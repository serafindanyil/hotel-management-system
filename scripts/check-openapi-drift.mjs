import { createHash } from 'node:crypto';
import { execSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const GENERATED_CLIENTS = [
  'apps/web-guest/src/shared/types/generated-api.ts',
  'apps/web-admin/src/shared/types/generated-api.ts',
];

const hashFile = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');

const hashClients = () => new Map(GENERATED_CLIENTS.map((path) => [path, hashFile(path)]));

const git = (...args) => spawnSync('git', args, { encoding: 'utf8' });

const hasUnstagedChanges = (path) => git('diff', '--quiet', '--', path).status !== 0;

const isUntracked = (path) => git('ls-files', '--others', '--exclude-standard', '--', path).stdout.trim() !== '';

const before = hashClients();
execSync('pnpm api:sync', { stdio: 'inherit' });
const after = hashClients();
const changed = GENERATED_CLIENTS.filter((path) => before.get(path) !== after.get(path));

if (changed.length > 0) {
  console.error('\nOpenAPI drift: pnpm api:sync changed the generated clients:');
  for (const path of changed) console.error(`  ${path}`);
  console.error('Commit the regenerated clients with the API change.');
  process.exit(1);
}

const unstaged = GENERATED_CLIENTS.filter((path) => hasUnstagedChanges(path) || isUntracked(path));

if (unstaged.length > 0) {
  console.error('\nOpenAPI drift: generated clients have unstaged or untracked changes:');
  for (const path of unstaged) console.error(`  ${path}`);
  console.error('Stage or commit the regenerated clients with the API change.');
  process.exit(1);
}

console.log('\nOpenAPI drift check passed: the generated clients match the API.');
