// backend/routes/courseRoutes.js
const express = require("express");
const router = express.Router();
const {
  getCourses,
  getBScCourses,
  getProgrammingCourses,
  getBooksByCourse,
  getChaptersByBook,
  getNotesByChapter,
} = require("../controllers/courseController");

router.get("/", getCourses);
router.get("/bsc-csit", getBScCourses);
router.get("/programming", getProgrammingCourses);
router.get("/books/:courseId", getBooksByCourse);
router.get("/chapters/:bookId", getChaptersByBook);
router.get("/notes/:chapterId", getNotesByChapter);

module.exports = router;