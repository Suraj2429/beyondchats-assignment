const express = require("express");
const router = express.Router();
const Article = require("../models/database");

// GET all articles
router.get("/", async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE article by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      {
        content: req.body.content,
        isUpdated: req.body.isUpdated || true
      },
      { new: true }
    );

    if (!updatedArticle) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.json(updatedArticle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
