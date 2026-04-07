const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const auth = require("../middleware/auth");

// ADD transaction (protected)
router.post("/add", auth, async (req, res) => {
  const { text, amount } = req.body;

  console.log(req.user); 

  const transaction = new Transaction({
    userId: req.user.id,
    text,
    amount
  });

  await transaction.save();

  res.json(transaction);
});

// GET only user's transactions
router.get("/", auth, async (req, res) => {
  const transactions = await Transaction.find({
    userId: req.user.id
  });

  res.json(transactions);
});

module.exports = router;