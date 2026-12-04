async function seedAccounts(client, accounts) {
  for (const { id, email, name, role, profile, passwordHash } of accounts) {
    await client.query(
      'INSERT INTO accounts (id, email, name, role, password_hash) VALUES ($1, $2, $3, $4, $5)',
      [id, email.toLowerCase(), name, role, passwordHash],
    );
    if (profile) {
      await client.query(
        `INSERT INTO applicant_profiles (account_id, student_name, student_number, faculty, email, phone)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [id, profile.studentName, profile.studentNumber, profile.faculty, profile.email, profile.phone],
      );
    }
  }
}

async function seedCampaign(client, campaignId, campaign) {
  for (const department of campaign.departments) {
    for (const position of department.positions) {
      await client.query('INSERT INTO positions (campaign_id, id) VALUES ($1, $2)', [campaignId, position.id]);
    }
  }

  for (const kind of ['draft', 'published']) {
    await client.query(
      `INSERT INTO campaign_snapshots
         (campaign_id, kind, name, host_club, description, instructions, opens_at, closes_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [campaignId, kind, campaign.name, campaign.hostClub, campaign.description,
        campaign.instructions, campaign.opensAt, campaign.closesAt],
    );
    for (const [departmentOrder, department] of campaign.departments.entries()) {
      await client.query(
        'INSERT INTO departments (campaign_id, kind, id, name, sort_order) VALUES ($1, $2, $3, $4, $5)',
        [campaignId, kind, department.id, department.name, departmentOrder],
      );
      for (const [positionOrder, position] of department.positions.entries()) {
        await client.query(
          `INSERT INTO snapshot_positions
             (campaign_id, kind, position_id, department_id, name, quota, description, requirements, sort_order)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [campaignId, kind, position.id, department.id, position.name, position.quota,
            position.description, position.requirements, positionOrder],
        );
      }
    }
  }
}

async function seedInterviewSetup(client, campaignId, rooms, settings) {
  for (const room of rooms) {
    await client.query('INSERT INTO rooms (id, name) VALUES ($1, $2)', [room.id, room.name]);
  }
  await client.query(
    `INSERT INTO interview_setups (campaign_id, interview_date, start_time, end_time, duration_minutes)
     VALUES ($1, $2, $3, $4, $5)`,
    [campaignId, settings.date, settings.start, settings.end, settings.durationMinutes],
  );
  for (const [order, roomId] of settings.roomIds.entries()) {
    await client.query(
      'INSERT INTO campaign_rooms (campaign_id, room_id, sort_order) VALUES ($1, $2, $3)',
      [campaignId, roomId, order],
    );
  }
  for (const [order, person] of settings.interviewers.entries()) {
    await client.query(
      'INSERT INTO campaign_interviewers (campaign_id, interviewer_id, sort_order) VALUES ($1, $2, $3)',
      [campaignId, person.id, order],
    );
    for (const [positionOrder, positionId] of person.positionIds.entries()) {
      await client.query(
        `INSERT INTO interviewer_qualifications (campaign_id, interviewer_id, position_id, sort_order)
         VALUES ($1, $2, $3, $4)`,
        [campaignId, person.id, positionId, positionOrder],
      );
    }
    for (const { start, end } of person.availability) {
      await client.query(
        `INSERT INTO interviewer_availability (campaign_id, interviewer_id, start_time, end_time)
         VALUES ($1, $2, $3, $4)`,
        [campaignId, person.id, start, end],
      );
    }
  }
  for (const { start, end } of settings.availabilityWindows) {
    const id = 'W-' + settings.date + '_' + start.replace(':', '') + '_' + end.replace(':', '');
    await client.query(
      'INSERT INTO availability_windows (campaign_id, id, start_time, end_time) VALUES ($1, $2, $3, $4)',
      [campaignId, id, start, end],
    );
  }
}

async function seedApplications(client, { campaignId, applications, accounts }, writeCv) {
  const profiles = new Map(accounts.map(({ id, profile }) => [id, profile]));
  for (const app of applications) {
    const { studentName, studentNumber, faculty, email, phone } = profiles.get(app.applicantId);
    const { key, size } = await writeCv();
    await client.query(
      `INSERT INTO applications (
         campaign_id, id, applicant_id, position_id, student_name, student_number, faculty,
         email, phone, motivation, submitted_at, private_note, cv_storage_key, cv_size_bytes
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
      [campaignId, app.id, app.applicantId, app.positionId, studentName, studentNumber, faculty,
        email, phone, app.motivation, app.submittedAt,
        app.id === 'A01' ? 'PA4 internal: verify the Content writing sample.' : '', key, size],
    );
    for (const [order, windowId] of app.availabilityWindowIds.entries()) {
      await client.query(
        `INSERT INTO application_windows (campaign_id, application_id, window_id, sort_order)
         VALUES ($1, $2, $3, $4)`,
        [campaignId, app.id, windowId, order],
      );
    }
  }
}

export async function replaceDemoRecords(client, seed, appToday, writeCv) {
  const { campaignId, applications, accounts, campaign, rooms, settings } = seed;
  // Acquire the same campaign row used by app writes before replacing related records.
  await client.query(
    `INSERT INTO campaigns (
       id, server_time, can_begin, next_application_number, availability_locked,
       schedule_locked, results_revision, results_published_at
     ) VALUES ($1, $2, true, $3, true, false, 0, NULL)
     ON CONFLICT (id) DO UPDATE SET
       server_time = EXCLUDED.server_time,
       can_begin = EXCLUDED.can_begin,
       next_application_number = EXCLUDED.next_application_number,
       availability_locked = EXCLUDED.availability_locked,
       schedule_locked = EXCLUDED.schedule_locked,
       results_revision = EXCLUDED.results_revision,
       results_published_at = EXCLUDED.results_published_at`,
    [campaignId, appToday, applications.length + 1],
  );
  const { rows: previousFiles } = await client.query(
    'DELETE FROM applications WHERE campaign_id = $1 RETURNING cv_storage_key',
    [campaignId],
  );
  await client.query('DELETE FROM schedules WHERE campaign_id = $1', [campaignId]);
  await client.query('DELETE FROM interview_setups WHERE campaign_id = $1', [campaignId]);
  await client.query('DELETE FROM campaign_snapshots WHERE campaign_id = $1', [campaignId]);
  await client.query('DELETE FROM positions WHERE campaign_id = $1', [campaignId]);
  await client.query('DELETE FROM accounts');
  await client.query('DELETE FROM rooms');

  await seedAccounts(client, accounts);
  await seedCampaign(client, campaignId, campaign);
  await seedInterviewSetup(client, campaignId, rooms, settings);
  await seedApplications(client, seed, writeCv);
  return previousFiles.map(({ cv_storage_key: key }) => key);
}
