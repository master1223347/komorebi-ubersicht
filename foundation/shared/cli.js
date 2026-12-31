import { dataRoot, readStore, writeStore, validatePreferences } from './store.js';

// The widget bridge accepts preference JSON on stdin to keep content out of shell arguments.
try {
  const [command, name] = process.argv.slice(2);
  if (name !== 'preferences') throw new Error('Unsupported store');
  if (command === 'read') {
    process.stdout.write(JSON.stringify({ ok: true, record: readStore(dataRoot, name, validatePreferences) }));
  } else if (command === 'write') {
    let input = '';
    for await (const chunk of process.stdin) input += chunk;
    const { data, revision } = JSON.parse(input);
    if (!Number.isSafeInteger(revision) || revision < 0 || revision >= Number.MAX_SAFE_INTEGER) {
      throw new Error('Invalid revision');
    }
    const record = writeStore(dataRoot, name, data, revision, validatePreferences);
    process.stdout.write(JSON.stringify({ ok: true, record }));
  } else {
    throw new Error('Unsupported command');
  }
} catch (error) {
  process.stdout.write(JSON.stringify({ ok: false, error: error.message }));
  process.exitCode = 1;
}
