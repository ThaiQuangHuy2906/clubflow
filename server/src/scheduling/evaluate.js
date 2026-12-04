import { compareText, contains, covers, overlaps, slotGrid } from './time.js';

const blankChoice = (applicationId) => ({ applicationId, slotId: null, interviewerId: null, roomId: null });

// What one evaluation needs: the grid inside the requested window, the people, the rooms and
// each applicant's covered slots.
export function schedulingContext(setup, shortlist, window) {
  const slots = slotGrid(setup);
  return {
    inside: window ? slots.filter((slot) => slot.date === window.date && contains(window, slot)) : [],
    people: [...(setup?.interviewers ?? [])].sort((a, b) => compareText(a.id, b.id)),
    rooms: [...(setup?.roomIds ?? [])].sort(compareText),
    available: new Map(
      shortlist.map((application) => [
        application.id,
        slots.filter((slot) => covers(application.windows, slot)).map((slot) => slot.id),
      ]),
    ),
  };
}

export const issue = (code, resourceId, applicationIds) => ({ code, resourceId, applicationIds });

// First free eligible combination by slot start, interviewer ID, then room ID. When none fits,
// the reason is the first that applies in the contract order.
function firstChoice(application, context, occupied) {
  const none = (code, resourceId) => ({
    slot: null,
    choice: blankChoice(application.id),
    reason: issue(code, resourceId, [application.id]),
  });
  const people = context.people.filter((person) => person.positionIds.includes(application.positionId));
  if (!people.length) return none('NO_QUALIFIED_INTERVIEWER', application.positionId);

  let sharedTime = false;
  for (const slot of context.inside) {
    if (!context.available.get(application.id).includes(slot.id)) continue;
    for (const person of people) {
      if (!covers(person.availability, slot)) continue;
      sharedTime = true;
      for (const roomId of context.rooms) {
        const taken = occupied.some(
          (other) =>
            overlaps(other.slot, slot) &&
            (other.applicantId === application.applicantId ||
              other.interviewerId === person.id ||
              other.roomId === roomId),
        );
        if (!taken) {
          return {
            slot,
            choice: { applicationId: application.id, slotId: slot.id, interviewerId: person.id, roomId },
            reason: null,
          };
        }
      }
    }
  }
  if (!sharedTime) return none('NO_SHARED_TIME', application.id);
  if (!context.rooms.length) return none('NO_ROOM', null);
  return none('NO_FREE_COMBINATION', application.id);
}

// The shortlist arrives in submission order, so earlier applications reserve their choice first.
export function generateAssignments(shortlist, context) {
  const occupied = [];
  return shortlist.map((application) => {
    const { slot, choice } = firstChoice(application, context, occupied);
    if (slot) occupied.push({ ...choice, slot, applicantId: application.applicantId });
    return choice;
  });
}

// Reasons one filled choice is not eligible on current data.
function choiceIssues(application, choice, slot, context) {
  const found = [];
  const add = (code, resourceId) => found.push(issue(code, resourceId, [application.id]));
  if (!slot) add('INVALID_SLOT', choice.slotId);
  else if (!context.available.get(application.id).includes(slot.id)) {
    add('APPLICANT_UNAVAILABLE', application.applicantId);
  }
  const person = context.people.find(({ id }) => id === choice.interviewerId);
  if (!person?.positionIds.includes(application.positionId)) add('UNQUALIFIED', choice.interviewerId);
  else if (slot && !covers(person.availability, slot)) add('INTERVIEWER_UNAVAILABLE', person.id);
  if (!context.rooms.includes(choice.roomId)) add('ROOM_UNAVAILABLE', choice.roomId);
  return found;
}

const sharedResources = [
  ['applicantId', 'APPLICANT_OVERLAP'],
  ['interviewerId', 'INTERVIEWER_OVERLAP'],
  ['roomId', 'ROOM_OVERLAP'],
];

// Both rows of an overlapping pair receive the same issue for every resource they share.
function markOverlaps(eligible) {
  eligible.forEach(({ row, slot }, index) => {
    for (const other of eligible.slice(index + 1)) {
      if (!overlaps(slot, other.slot)) continue;
      for (const [field, code] of sharedResources) {
        if (row[field] !== other.row[field]) continue;
        const shared = issue(code, row[field], [row.applicationId, other.row.applicationId]);
        row.issues.push(shared);
        other.row.issues.push(shared);
        row.status = other.row.status = 'Conflict';
      }
    }
  });
}

// One row per shortlisted application in ID order. With explain false, a row without a choice
// only says that nothing is assigned yet.
export function evaluateRows(shortlist, context, assignments, { explain = true } = {}) {
  const selected = new Map(assignments.map((choice) => [choice.applicationId, choice]));
  const ordered = [...shortlist].sort((a, b) => compareText(a.id, b.id));
  const eligible = [];
  const unfilled = [];

  const rows = ordered.map((application) => {
    const choice = selected.get(application.id) ?? blankChoice(application.id);
    const { slotId, interviewerId, roomId } = choice;
    const row = {
      applicationId: application.id,
      applicantId: application.applicantId,
      applicantName: application.applicantName,
      positionId: application.positionId,
      positionName: application.positionName,
      availableSlotIds: context.available.get(application.id),
      slotId,
      interviewerId,
      roomId,
      status: 'Unassigned',
      issues: [],
    };
    if (!slotId) {
      unfilled.push({ application, row });
      return row;
    }
    const slot = context.inside.find(({ id }) => id === slotId);
    row.issues = choiceIssues(application, choice, slot, context);
    if (!row.issues.length) {
      row.status = 'Proposed';
      eligible.push({ row, slot });
    }
    return row;
  });

  // A row without a choice is checked against the choices the other rows hold.
  const occupied = eligible.map(({ row, slot }) => ({ ...row, slot }));
  for (const { application, row } of unfilled) {
    const reason = explain ? firstChoice(application, context, occupied).reason : null;
    row.issues = [reason ?? issue('NO_ASSIGNMENT', null, [row.applicationId])];
  }
  markOverlaps(eligible);
  return rows;
}

export function countRows(rows) {
  const counts = { total: rows.length, proposed: 0, unassigned: 0, conflict: 0, confirmed: 0 };
  for (const row of rows) counts[row.status.toLowerCase()] += 1;
  return counts;
}
