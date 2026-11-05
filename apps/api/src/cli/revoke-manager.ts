import { RevokeManagerHandler } from '../modules/identity/index.js';

import { runRoleCommand } from './run-role-command.js';

await runRoleCommand(process.argv.slice(2), RevokeManagerHandler);
