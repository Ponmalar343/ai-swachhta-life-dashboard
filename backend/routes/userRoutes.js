const express = require("express");
const router = express.Router();

// Temporary in-memory data (for now)
let users = [
  { _id: "1", name: "Admin User", email: "admin@test.com", role: "admin" },
];

// GET all users
router.get("/", (req, res) => {
  res.json(users);
});

// CREATE user
router.post("/", (req, res) => {
  const newUser = {
    _id: Date.now().toString(),
    ...req.body,
  };
  users.push(newUser);
  res.json(newUser);
});

// DELETE user
router.delete("/:id", (req, res) => {
  users = users.filter((u) => u._id !== req.params.id);
  res.json({ message: "User deleted" });
});

// UPDATE user
router.put("/:id", (req, res) => {
  users = users.map((u) =>
    u._id === req.params.id ? { ...u, ...req.body } : u
  );
  res.json({ message: "User updated" });
});

module.exports = router;