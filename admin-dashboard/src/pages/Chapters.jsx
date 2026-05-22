// src/pages/Chapters.jsx
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import API from "../api/api";
import Modal from "../components/Modal";

export default function Chapters() {
  const [chapters, setChapters] = useState([]);
  const [books, setBooks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingChapter, setEditingChapter] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    bookId: "",
    description: "",
    order: 0,
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      fetchBooks();
    }
  }, [selectedCourse]);

  useEffect(() => {
    if (selectedBook) {
      fetchChapters();
    }
  }, [selectedBook]);

  const fetchCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
      if (res.data.length > 0) {
        setSelectedCourse(res.data[0]._id);
      }
    } catch (error) {
      toast.error("Failed to fetch courses");
      setLoading(false);
    }
  };

  const fetchBooks = async () => {
    try {
      const res = await API.get(`/courses/books/${selectedCourse}`);
      setBooks(res.data);
      if (res.data.length > 0) {
        setSelectedBook(res.data[0]._id);
      } else {
        setSelectedBook("");
        setChapters([]);
      }
    } catch (error) {
      toast.error("Failed to fetch books");
      setLoading(false);
    }
  };

  const fetchChapters = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/courses/chapters/${selectedBook}`);
      setChapters(res.data);
    } catch (error) {
      toast.error("Failed to fetch chapters");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingChapter) {
        await API.put(`/admin/chapters/${editingChapter._id}`, formData);
        toast.success("Chapter updated successfully");
      } else {
        await API.post("/admin/chapters", formData);
        toast.success("Chapter created successfully");
      }
      fetchChapters();
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this chapter?")) {
      try {
        await API.delete(`/admin/chapters/${id}`);
        toast.success("Chapter deleted successfully");
        fetchChapters();
      } catch (error) {
        toast.error("Failed to delete chapter");
      }
    }
  };

  const openModal = (chapter = null) => {
    if (chapter) {
      setEditingChapter(chapter);
      setFormData({
        title: chapter.title,
        bookId: chapter.bookId,
        description: chapter.description || "",
        order: chapter.order || 0,
      });
    } else {
      setEditingChapter(null);
      setFormData({
        title: "",
        bookId: selectedBook,
        description: "",
        order: 0,
      });
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingChapter(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Chapters Management</h1>
        <button
          onClick={() => openModal()}
          disabled={!selectedBook}
          className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + Add Chapter
        </button>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-slate-300 mb-2">Select Course</label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full md:w-96 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
          >
            {courses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.title} {course.semester && `(Sem ${course.semester})`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-slate-300 mb-2">Select Book</label>
          <select
            value={selectedBook}
            onChange={(e) => setSelectedBook(e.target.value)}
            className="w-full md:w-96 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="">Select Book</option>
            {books.map((book) => (
              <option key={book._id} value={book._id}>
                {book.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center text-white">Loading...</div>
      ) : (
        <div className="space-y-4">
          {chapters.map((chapter, index) => (
            <div key={chapter._id} className="bg-slate-800 rounded-xl p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-cyan-400 font-bold">#{index + 1}</span>
                    <h3 className="text-xl font-semibold text-white">{chapter.title}</h3>
                  </div>
                  {chapter.description && <p className="text-slate-400">{chapter.description}</p>}
                  {chapter.order !== undefined && (
                    <p className="text-slate-500 text-sm mt-2">Order: {chapter.order}</p>
                  )}
                </div>
                <div className="flex space-x-3 ml-4">
                  <button
                    onClick={() => openModal(chapter)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(chapter._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {chapters.length === 0 && selectedBook && (
            <div className="text-center text-slate-400 py-8">No chapters found for this book</div>
          )}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingChapter ? "Edit Chapter" : "Add Chapter"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-300 mb-2">Chapter Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-2">Book</label>
            <select
              value={formData.bookId}
              onChange={(e) => setFormData({ ...formData, bookId: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              required
            >
              <option value="">Select Book</option>
              {books.map((book) => (
                <option key={book._id} value={book._id}>
                  {book.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-300 mb-2">Description (Optional)</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-2">Order (Optional)</label>
            <input
              type="number"
              value={formData.order}
              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button type="submit" className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition">
              Save
            </button>
            <button type="button" onClick={closeModal} className="flex-1 bg-slate-600 hover:bg-slate-700 text-white py-2 rounded-lg transition">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}