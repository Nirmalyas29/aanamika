// npm run secret: prints a random value to paste into Vercel as ADMIN_SECRET.
import { randomBytes } from 'node:crypto';

console.log(randomBytes(48).toString('base64url'));
