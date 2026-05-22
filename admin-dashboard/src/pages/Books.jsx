// src/pages/Books.jsx
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import API from "../api/api";
import Modal from "../components/Modal";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    courseId: "",
    author: "",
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

  const fetchCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
      if (res.data.length > 0) {
        setSelectedCourse(res.data[0]._id);
      }
    } catch (error) {
      toast.error("Failed to fetch courses");
    }
  };

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/courses/books/${selectedCourse}`);
      setBooks(res.data);
    } catch (error) {
      toast.error("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await API.put(`/admin/books/${editingBook._id}`, formData);
        toast.success("Book updated successfully");
      } else {
        await API.post("/admin/books", formData);
        toast.success("Book created successfully");
      }
      fetchBooks();
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await API.delete(`/admin/books/${id}`);
        toast.success("Book deleted successfully");
        fetchBooks();
      } catch (error) {
        toast.error("Failed to delete book");
      }
    }
  };

  const openModal = (book = null) => {
    if (book) {
      setEditingBook(book);
      setFormData({
        title: book.title,
        courseId: book.courseId,
        author: book.author || "",
        description: book.description || "",
        order: book.order || 0,
      });
    } else {
      setEditingBook(null);
      setFormData({
        title: "",
        courseId: selectedCourse,
        author: "",
        description: "",
        order: 0,
      });
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingBook(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Books Management</h1>
        <button
          onClick={() => openModal()}
          className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg transition"
        >
          + Add Book
        </button>
      </div>

      <div className="mb-6">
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

      {loading ? (
        <div className="text-center text-white">Loading...</div>
      ) : (
        <div className="space-y-4">
          {books.map((book) => (
            <div key={book._id} className="bg-slate-800 rounded-xl p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{book.title}</h3>
                  {book.author && <p className="text-cyan-400 mb-2">by {book.author}</p>}
                  {book.description && <p className="text-slate-400">{book.description}</p>}
                  {book.order !== undefined && (
                    <p className="text-slate-500 text-sm mt-2">Order: {book.order}</p>
                  )}
                </div>
                <div className="flex space-x-3 ml-4">
                  <button
                    onClick={() => openModal(book)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {books.length === 0 && (
            <div className="text-center text-slate-400 py-8">No books found for this course</div>
          )}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingBook ? "Edit Book" : "Add Book"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-300 mb-2">Book Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-2">Course</label>
            <select
              value={formData.courseId}
              onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              required
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course._id} value={course._id}>
                  {course.title} {course.semester && `(Sem ${course.semester})`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-300 mb-2">Author (Optional)</label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
            />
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