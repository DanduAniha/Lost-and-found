const express = require("express");
const Item = require("../models/item");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// POST ITEM (Protected)
router.post("/", protect, upload.single("image"), async (req, res) => {
  try {
    const { title, description, category, location, type } = req.body;

    const item = await Item.create({
      title,
      description,
      category,
      location,
      type,
      user: req.user,
      image: req.file ? req.file.path : null
    });

    res.status(201).json({
      message: "Item posted successfully",
      item
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// GET ALL ITEMS

router.get("/", async (req, res) => {
  try {
    const { type, search } = req.query;

    let filter = {};

    if (type && type !== "") {
      filter.type = type;
    }

    if (search && search !== "") {
      filter.title = { $regex: search, $options: "i" };
    }

    const items = await Item.find(filter);

    res.json(items);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
    
  router.delete("/:id", protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    // 🔥 Owner check
    if (item.user.toString() !== req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await item.deleteOne();

    res.json({ message: "Item deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



module.exports = router;
