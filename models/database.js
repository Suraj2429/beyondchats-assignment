const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  url: String,
  updated: {
    type: Boolean,
    default: false
  },
  refs: [String]
}, { timestamps: true });

module.exports = mongoose.model("Blog", blogSchema);
