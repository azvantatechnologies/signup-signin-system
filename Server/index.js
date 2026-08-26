require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const express = require("express");
const app = express();
app.use(express.json());
const mongoose = require("mongoose");
const PORT = 5000;
const cors = require("cors");
app.use(cors());
const authMiddleware = require('./middleware/auth');

// ---- AUTH ----

app.post("/signup", async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).send({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const newUser = new User({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
    });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.status(201).send({
      token,
      user: { id: newUser._id, name: newUser.name, email: newUser.email },
    });
  } catch (err) {
    res.status(500).send({ error: "Something went wrong" });
  }
});

app.post("/signin", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).send({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) {
      return res.status(400).send({ error: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.send({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).send({ error: "Something went wrong" });
  }
});

// ---- PROFILE (sirf apna data - login zaroori) ----

app.get('/profile', authMiddleware, async (req, res) => {
  const user = await User.findById(req.userId).select('-password');
  if (!user) {
    return res.status(404).send({ error: "User not found" });
  }
  res.send(user);
});

app.put('/profile', authMiddleware, async (req, res) => {
  const updateData = { name: req.body.name, email: req.body.email };

  // password sirf tab update karo jab user ne nayi di ho, aur hash karke
  if (req.body.password) {
    updateData.password = await bcrypt.hash(req.body.password, 10);
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.userId,
    updateData,
    { returnDocument: "after" }
  ).select('-password');

  if (!updatedUser) {
    return res.status(404).send({ error: "User not found" });
  }

  res.send(updatedUser);
});

app.delete('/profile', authMiddleware, async (req, res) => {
  const deletedUser = await User.findByIdAndDelete(req.userId);

  if (!deletedUser) {
    return res.status(404).send({ error: "User not found" });
  }

  res.send({ message: "Account deleted" });
});

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Connection error:", err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});