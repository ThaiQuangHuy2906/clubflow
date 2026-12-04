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

// First free eligible combination by slot start, interviewer ID, then room ID.
function firstChoice(application, context, occupied) {
  const people = context.people.filter((person) => person.positionIds.includes(application.positionId));
  for (const slot of context.inside) {
    if (!context.available.get(application.id).includes(slot.id)) continue;
    for (const person of people) {
      if (!covers(person.availability, slot)) continue;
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
          };
        }
      }
    }
  }
  return { slot: null, choice: blankChoice(application.id) };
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

export function evaluateRows(shortlist, context, assignments) {
  const selected = new Map(assignments.map((choice) => [choice.applicationId, choice]));
  return [...shortlist]
    .sort((a, b) => compareText(a.id, b.id))
    .map((application) => {
      const { slotId, interviewerId, roomId } = selected.get(application.id) ?? blankChoice(application.id);
      return {
        applicationId: application.id,
        applicantId: application.applicantId,
        applicantName: application.applicantName,
        positionId: application.positionId,
        positionName: application.positionName,
        availableSlotIds: context.available.get(application.id),
        slotId,
        interviewerId,
        roomId,
        status: slotId ? 'Proposed' : 'Unassigned',
        issues: [],
      };
    });
}

export function countRows(rows) {
  const counts = { total: rows.length, proposed: 0, unassigned: 0, conflict: 0, confirmed: 0 };
  for (const row of rows) counts[row.status.toLowerCase()] += 1;
  return counts;
}
