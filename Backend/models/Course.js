// backend/models/Course.js
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["bsc_csit", "programming"],
      required: true,
    },
    semester: {
      type: Number,
      required: function() {
        return this.type === "bsc_csit";
      },
      min: 1,
      max: 8,
    },
    description: String,
    thumbnail: String,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Course", courseSchema);