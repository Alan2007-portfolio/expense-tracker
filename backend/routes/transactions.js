const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const auth = require("../middleware/auth");

// ADD
router.post("/add", auth, async (req, res) => {
  const { text, amount } = req.body;

  const transaction = new Transaction({
    userId: req.user.id,
    text,
    amount
  });

  await transaction.save();
  res.json(transaction);
});

// GET
router.get("/", auth, async (req, res) => {
  const transactions = await Transaction.find({
    userId: req.user.id
  });

  res.json(transactions);
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

module.exports = router;