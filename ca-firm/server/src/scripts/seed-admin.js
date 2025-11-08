import dotenv from 'dotenv';
dotenv.config();
import bcrypt from 'bcrypt';
import { connectToDatabase } from '../config/db.js';
import { Admin } from '../models/Admin.js';

const email = process.argv[2] || 'admin@example.com';
const name = process.argv[3] || 'Admin';
const password = process.argv[4] || 'password';

await connectToDatabase();
const existing = await Admin.findOne({ email });
if (existing) {
  console.log('Admin already exists');
  process.exit(0);
}
const passwordHash = await bcrypt.hash(password, 10);
await Admin.create({ email, name, passwordHash });
console.log('Admin created:', email);
process.exit(0);


