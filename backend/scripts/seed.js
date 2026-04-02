require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/user.model");

mongoose.connect(process.env.MONGO_URI);

(async () => {
  await User.deleteMany();

  const hashedPassword = await bcrypt.hash("123456", 10);

  await User.create({
    name: "Admin",
    email: "admin@test.com",
    password: hashedPassword,
    role: "Admin"
  });

  console.log("✅ Seeded Admin User!");
  process.exit();
})();