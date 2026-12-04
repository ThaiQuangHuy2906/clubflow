export async function lockCampaign(client) {
  const {
    rows: [campaign],
  } = await client.query('SELECT * FROM campaigns WHERE id = $1 FOR UPDATE', ['CF-2026-01']);
  if (!campaign) throw new Error('The campaign runtime row is missing.');
  return campaign;
}

export async function clearCampaignRecords(client, campaignId) {
  const { rows } = await client.query(
    'DELETE FROM applications WHERE campaign_id = $1 RETURNING cv_storage_key',
    [campaignId],
  );
  await client.query('DELETE FROM schedules WHERE campaign_id = $1', [campaignId]);
  await client.query('DELETE FROM interview_setups WHERE campaign_id = $1', [campaignId]);
  await client.query('DELETE FROM campaign_snapshots WHERE campaign_id = $1', [campaignId]);
  await client.query('DELETE FROM positions WHERE campaign_id = $1', [campaignId]);
  return rows.map(({ cv_storage_key: key }) => key);
}
