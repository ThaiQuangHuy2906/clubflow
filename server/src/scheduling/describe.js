// One readable sentence per issue, naming the affected applications and the resource.

const sentences = {
  NO_ASSIGNMENT: () => 'has no assignment.',
  NO_QUALIFIED_INTERVIEWER: (id) => `: no interviewer is qualified for position ${id}.`,
  NO_SHARED_TIME: () => ': no time suits both the applicant and a qualified interviewer.',
  NO_ROOM: () => ': no room is selected.',
  NO_FREE_COMBINATION: () => ': no free slot, interviewer and room combination remains.',
  INVALID_SLOT: (id) => `: slot ${id} is outside the window or does not exist.`,
  APPLICANT_UNAVAILABLE: (id) => `: applicant ${id} is unavailable at this time.`,
  INTERVIEWER_UNAVAILABLE: (id) => `: interviewer ${id} is unavailable at this time.`,
  UNQUALIFIED: (id) => `: interviewer ${id} is not qualified for this position.`,
  ROOM_UNAVAILABLE: (id) => `: room ${id} is not selected in interview setup.`,
};

const overlapKinds = {
  APPLICANT_OVERLAP: 'applicant',
  INTERVIEWER_OVERLAP: 'interviewer',
  ROOM_OVERLAP: 'room',
};

export function describeIssue({ code, resourceId, applicationIds }) {
  if (overlapKinds[code]) {
    return `${applicationIds.join(' and ')} overlap for ${overlapKinds[code]} ${resourceId}.`;
  }
  const sentence = sentences[code](resourceId);
  return applicationIds.join(', ') + (sentence.startsWith(':') ? '' : ' ') + sentence;
}
