const express = require("express");
const router = express.Router();
const Inventory = require("../models/inventory");

/* ================= CREATE ================= */
router.post("/add", async (req, res) => {
  try {
    const item = new Inventory({
      ...req.body,
      lastSoldAt: new Date()
    });
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= READ ================= */
router.get("/", async (req, res) => {
  try {
    const items = await Inventory.find();
    const today = new Date();

    const result = items.map(item => {
      let status = "HEALTHY";

      if (item.quantity <= item.threshold) {
        status = "LOW STOCK";
      }

      if (
        item.lastSoldAt &&
        (today - item.lastSoldAt) / (1000 * 60 * 60 * 24) > 60
      ) {
        status = "DEAD STOCK";
      }

      return { ...item._doc, status };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= UPDATE ================= */
router.put("/update/:id", async (req, res) => {
  try {
    const item = await Inventory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= DELETE ================= */
router.delete("/delete/:id", async (req, res) => {
  try {
    await Inventory.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= DEAD STOCK DEMO ================= */
router.post("/mark-dead/:id", async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id);
    item.lastSoldAt = new Date(Date.now() - 70 * 24 * 60 * 60 * 1000);
    await item.save();
    res.json({ message: "Item marked as DEAD STOCK" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
/* ================= SELL ITEM ================= */
router.post("/sell/:id", async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (item.quantity <= 0) {
      return res.status(400).json({ message: "Out of stock" });
    }

    item.quantity -= 1;
    item.lastSoldAt = new Date(); // 
    await item.save();

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
