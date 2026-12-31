import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { randomUUID } from 'node:crypto';
import { schemaVersion, validateScale } from './core.js';

export const dataRoot = path.join(os.homedir(), 'Library', 'Application Support', 'Komorebi', 'data');

function fileFor(root, name) {
  if (!/^[a-z][a-z0-9-]*$/.test(name)) throw new Error('Invalid store name');
  return path.join(root, name + '.json');
}

export function readStore(root, name, validate) {
  const file = fileFor(root, name);
  let contents;
  try {
    contents = fs.readFileSync(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
  const record = JSON.parse(contents);
  if (record.schemaVersion !== schemaVersion || !Number.isSafeInteger(record.revision) ||
      record.revision < 1 || !validate(record.data)) {
    throw new Error('Unsupported or invalid store');
  }
  return record;
}

// A lock protects the read/check/rename sequence across helper invocations.
export function writeStore(root, name, data, expectedRevision, validate) {
  const file = fileFor(root, name);
  if (!validate(data)) throw new Error('Invalid data');
  fs.mkdirSync(root, { recursive: true, mode: 0o700 });
  const lock = file + '.lock';
  const descriptor = fs.openSync(lock, 'wx', 0o600);
  const temporary = file + '.' + randomUUID() + '.tmp';
  try {
    const current = readStore(root, name, validate);
    if ((current?.revision ?? 0) !== expectedRevision) throw new Error('Revision conflict');
    const record = { schemaVersion, revision: expectedRevision + 1, data };
    const output = fs.openSync(temporary, 'wx', 0o600);
    try {
      fs.writeFileSync(output, JSON.stringify(record));
      fs.fsyncSync(output);
    } finally {
      fs.closeSync(output);
    }
    fs.renameSync(temporary, file);
    return record;
  } finally {
    fs.closeSync(descriptor);
    fs.rmSync(temporary, { force: true });
    fs.unlinkSync(lock);
  }
}

export function validatePreferences(data) {
  return data !== null && typeof data === 'object' && !Array.isArray(data) &&
    Object.entries(data).every(([key, value]) =>
      /^[a-z][a-z0-9-]*$/.test(key) && value !== null &&
      typeof value === 'object' && !Array.isArray(value) &&
      Object.keys(value).every(field => field === 'scale' || field === 'reducedMotion') &&
      (value.scale === undefined || validateScale(value.scale)) &&
      (value.reducedMotion === undefined || typeof value.reducedMotion === 'boolean'));
}
