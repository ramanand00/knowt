// backend/controllers/courseController.js
const Course = require("../models/Course");
const Book = require("../models/Book");
const Chapter = require("../models/Chapter");
const Note = require("../models/Note");

// Get all courses
const getCourses = async (req, res) => {
  try {
    const { type } = req.query;
    let query = { isActive: true };
    
    if (type) {
      query.type = type;
    }
    
    const courses = await Course.find(query).sort("semester order");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get BSc CSIT courses by semester
const getBScCourses = async (req, res) => {
  try {
    const courses = await Course.find({ 
      type: "bsc_csit", 
      isActive: true 
    }).sort("semester");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get programming courses
const getProgrammingCourses = async (req, res) => {
  try {
    const courses = await Course.find({ 
      type: "programming", 
      isActive: true 
    }).sort("createdAt");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get books by course
const getBooksByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const books = await Book.find({ courseId }).sort("order");
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get chapters by book
const getChaptersByBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const chapters = await Chapter.find({ bookId }).sort("order");
    res.json(chapters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get notes by chapter
const getNotesByChapter = async (req, res) => {
  try {
    const { chapterId } = req.params;
    const notes = await Note.find({ chapterId }).sort("order");
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin Controllers
const createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createChapter = async (req, res) => {
  try {
    const chapter = await Chapter.create(req.body);
    res.status(201).json(chapter);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(chapter);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteChapter = async (req, res) => {
  try {
    await Chapter.findByIdAndDelete(req.params.id);
    res.json({ message: "Chapter deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createNote = async (req, res) => {
  try {
    const note = await Note.create(req.body);
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCourses,
  getBScCourses,
  getProgrammingCourses,
  getBooksByCourse,
  getChaptersByBook,
  getNotesByChapter,
  createCourse,
  updateCourse,
  deleteCourse,
  createBook,
  updateBook,
  deleteBook,
  createChapter,
  updateChapter,
  deleteChapter,
  createNote,
  updateNote,
  deleteNote,
};