import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./src/models/User.ts";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

const username = "anoirtaktak";
const email = "anoirtaktak@hotmail.fr";
const password = "viscabarca007";

const hashed = await bcrypt.hash(password, 10);

await User.create({
  username,
  email,
  password: hashed,
});

console.log("✅ Admin créé !");
process.exit();
