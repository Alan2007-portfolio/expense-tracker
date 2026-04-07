const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const auth = require("../middleware/auth");

// ADD TRANSACTION
router.post("/add", auth, async (req, res) => {
  try {
    const { text, amount } = req.body;

    const transaction = new Transaction({
      userId: req.user.id,
      text,
      amount
    });

    await transaction.save();
    res.json(transaction);
  } catch (err) {
    console.error(err);
    res.status(500).json("Error adding transaction");
  }
});

// GET USER TRANSACTIONS
router.get("/", auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user.id
    });

    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json("Error fetching transactions");
  }
});

// DELETE TRANSACTION 
router.delete("/:id", auth, async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json("Transaction not found");
    }

    
    if (transaction.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json("Not allowed");
    }

    await Transaction.findByIdAndDelete(req.params.id);

    res.json({ message: "Transaction deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json("Error deleting transaction");
  }
});

module.exports = router;