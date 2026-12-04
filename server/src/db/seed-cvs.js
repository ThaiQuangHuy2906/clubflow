import { realpath, rm } from 'node:fs/promises';
import { join, relative } from 'node:path';

const seedKeyPattern = /^seed-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\.pdf$/;

export async function removeSeedFiles(directory, keys) {
  const seedKeys = keys.filter((key) => seedKeyPattern.test(key));
  if (!seedKeys.length) return;

  const physicalDirectory = await realpath(directory).catch((error) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  if (!physicalDirectory) return;
  if (relative(directory, physicalDirectory) !== '') {
    throw new Error('UPLOAD_DIR must be a physical directory.');
  }
  await Promise.all(seedKeys.map((key) => rm(join(directory, key), { force: true })));
}
