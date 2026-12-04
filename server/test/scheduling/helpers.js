import assert from 'node:assert/strict';
import { createAppFixture } from '../helpers/app-fixture.js';

export const campaignId = 'CF-2026-01';
export const fullWindow = { date: '2026-11-24', start: '09:00', end: '12:00' };

export const slot = (start, end) => '2026-11-24_' + start.replace(':', '') + '_' + end.replace(':', '');

export const assignment = (applicationId, slotId, interviewerId, roomId) => ({
  applicationId,
  slotId,
  interviewerId,
  roomId,
});

// The direct seed settings, as the setup contract accepts them.
export function seedSettings() {
  const wholeWindow = () => [{ start: '09:00', end: '12:00' }];
  return {
    date: '2026-11-24',
    start: '09:00',
    end: '12:00',
    durationMinutes: 20,
    roomIds: ['R-A', 'R-B', 'R-C'],
    interviewers: [
      { id: 'I01', positionIds: ['content', 'comms'], availability: wholeWindow() },
      { id: 'I02', positionIds: ['comms', 'content'], availability: wholeWindow() },
    ],
    availabilityWindows: [
      { start: '09:00', end: '09:20' },
      { start: '09:20', end: '09:40' },
      { start: '09:40', end: '10:00' },
      { start: '10:00', end: '12:00' },
    ],
  };
}

// An app fixture plus signed-in HTTP callers. request() returns the status and the parsed reply.
export async function createSchedulingFixture(t, options) {
  const fixture = await createAppFixture(t, options);
  const tokens = new Map();

  async function request(alias, method, path, body, headers = {}) {
    if (alias && !tokens.has(alias)) tokens.set(alias, (await fixture.login(alias)).token);
    const response = await fetch(new URL(path, fixture.baseUrl), {
      method,
      headers: {
        ...(alias && { Authorization: 'Bearer ' + tokens.get(alias) }),
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: typeof body === 'string' || body === undefined ? body : JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    const text = await response.text();
    const type = response.headers.get('Content-Type') ?? '';
    return {
      status: response.status,
      headers: response.headers,
      body: type.startsWith('application/json') ? JSON.parse(text) : text,
    };
  }

  // Screening belongs to the applications module, so tests arrange its outcome in the database.
  async function screen(statuses) {
    for (const [id, status] of Object.entries(statuses)) {
      const { rowCount } = await fixture.pool.query(
        'UPDATE applications SET status = $3, screening_revision = screening_revision + 1 WHERE campaign_id = $1 AND id = $2',
        [campaignId, id, status],
      );
      assert.equal(rowCount, 1);
    }
  }

  return { ...fixture, request, screen };
}

// Every persisted value the scheduling module can write.
export async function readSchedulingState(pool) {
  const { rows } = await pool.query(
    `SELECT jsonb_build_object(
       'campaign', (SELECT to_jsonb(c) FROM campaigns c WHERE c.id = $1),
       'setup', (SELECT to_jsonb(s) FROM interview_setups s WHERE s.campaign_id = $1),
       'rooms', (SELECT jsonb_agg(to_jsonb(r) ORDER BY r.sort_order) FROM campaign_rooms r WHERE r.campaign_id = $1),
       'people', (SELECT jsonb_agg(to_jsonb(p) ORDER BY p.sort_order) FROM campaign_interviewers p WHERE p.campaign_id = $1),
       'qualifications', (SELECT jsonb_agg(to_jsonb(q) ORDER BY q.interviewer_id, q.sort_order)
                          FROM interviewer_qualifications q WHERE q.campaign_id = $1),
       'availability', (SELECT jsonb_agg(to_jsonb(a) ORDER BY a.interviewer_id, a.start_time)
                        FROM interviewer_availability a WHERE a.campaign_id = $1),
       'windows', (SELECT jsonb_agg(to_jsonb(w) ORDER BY w.start_time) FROM availability_windows w WHERE w.campaign_id = $1),
       'schedule', (SELECT to_jsonb(s) FROM schedules s WHERE s.campaign_id = $1),
       'assignments', (SELECT jsonb_agg(to_jsonb(a) ORDER BY a.application_id)
                       FROM schedule_assignments a WHERE a.campaign_id = $1),
       'interviews', (SELECT jsonb_agg(to_jsonb(i) ORDER BY i.id) FROM interviews i WHERE i.campaign_id = $1),
       'assessments', (SELECT jsonb_agg(to_jsonb(a) ORDER BY a.interview_id) FROM assessments a WHERE a.campaign_id = $1),
       'decisions', (SELECT jsonb_agg(to_jsonb(d) ORDER BY d.application_id) FROM decisions d WHERE d.campaign_id = $1)
     ) AS state`,
    [campaignId],
  );
  return rows[0].state;
}
