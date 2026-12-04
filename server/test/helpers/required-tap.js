import { resolve } from 'node:path';
import { tap } from 'node:test/reporters';

export default async function* requiredTap(source) {
  let summary;
  let emptyFile = false;

  async function* observe() {
    for await (const event of source) {
      if (event.type === 'test:summary') {
        if (event.data.file === undefined) summary = event.data;
        else if (event.data.counts.tests === 0) emptyFile = true;
      }
      if (event.type === 'test:pass') {
        const { file, name, line, column } = event.data;
        // Node can report an empty worker as a passing test named after its file.
        if (file && line === 1 && column === 1 && resolve(name) === resolve(file)) emptyFile = true;
      }
      yield event;
    }
  }

  yield* tap(observe());
  const counts = summary?.counts;
  if (!summary?.success) process.exitCode = 1;
  if (!counts?.tests || emptyFile || counts.skipped || counts.todo || counts.cancelled) {
    process.exitCode = 1;
    yield '# PA4 requires nonempty test files and no skipped, TODO or cancelled tests.\n';
  }
}
