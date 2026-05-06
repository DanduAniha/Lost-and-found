const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    category: {
      type: String
    },
    location: {
      type: String
    },
    type: {
      type: String,
      enum: ["lost", "found"],
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    image: {
  type: String
},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
