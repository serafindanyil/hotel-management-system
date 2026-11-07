// Temporary manual-test helper for HMS-7 (deleted after the run). Secrets are never printed.
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { cert, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const CREDS = '/private/tmp/claude-501/-Users-danyil-Development-GitHub-hotel-management-system/8b119c92-6e83-49ca-8fae-28a4a02d9869/scratchpad/creds.json';
const env = Object.fromEntries(readFileSync('/Users/danyil/Development/GitHub/hotel-management-system/.env', 'utf8').split('\n').filter((l) => /^[A-Z_]+=/.test(l)).map((l) => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, '')]; }));
const projectId = env.FIREBASE_PROJECT_ID;
const auth = getAuth(initializeApp({ projectId, credential: cert({ projectId, clientEmail: env.FIREBASE_CLIENT_EMAIL, privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') }) }));
const creds = existsSync(CREDS) ? JSON.parse(readFileSync(CREDS, 'utf8')) : {};
const save = () => writeFileSync(CREDS, JSON.stringify(creds), { mode: 0o600 });
const [cmd, addr, arg] = process.argv.slice(2);
const signIn = async (email) => {
  const r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + env.NEXT_PUBLIC_FIREBASE_API_KEY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password: creds[email].password, returnSecureToken: true }) });
  return { status: r.status, body: await r.json() };
};
if (cmd === 'create') {
  const password = randomBytes(12).toString('hex');
  const user = await auth.createUser({ email: addr, password, emailVerified: arg === 'verified' });
  creds[addr] = { password, uid: user.uid }; save();
  console.log(JSON.stringify({ created: addr, verified: arg === 'verified', uid: user.uid }));
} else if (cmd === 'uid') {
  console.log(creds[addr].uid);
} else if (cmd === 'token') {
  const { status, body } = await signIn(addr);
  console.log(JSON.stringify({ status, idToken: body.idToken, refreshToken: body.refreshToken, error: body.error?.message }));
} else if (cmd === 'refresh') {
  const r = await fetch('https://securetoken.googleapis.com/v1/token?key=' + env.NEXT_PUBLIC_FIREBASE_API_KEY, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: addr }) });
  const body = await r.json();
  console.log(JSON.stringify({ status: r.status, hasIdToken: Boolean(body.id_token), error: body.error?.message }));
} else if (cmd === 'claims') {
  const u = await auth.getUser(creds[addr].uid);
  console.log(JSON.stringify({ emailVerified: u.emailVerified, claims: u.customClaims ?? null }));
}
