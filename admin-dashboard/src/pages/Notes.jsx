// src/pages/Notes.jsx
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import API from "../api/api";
import Modal from "../components/Modal";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [courses, setCourses] = useState([]);
  const [books, setBooks] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    chapterId: "",
    pdfUrl: "",
    description: "",
    fileSize: "",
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

  useEffect(() => {
    if (selectedChapter) {
      fetchNotes();
    }
  }, [selectedChapter]);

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
        setSelectedChapter("");
      }
    } catch (error) {
      toast.error("Failed to fetch books");
    }
  };

  const fetchChapters = async () => {
    try {
      const res = await API.get(`/courses/chapters/${selectedBook}`);
      setChapters(res.data);
      if (res.data.length > 0) {
        setSelectedChapter(res.data[0]._id);
      } else {
        setSelectedChapter("");
        setNotes([]);
      }
    } catch (error) {
      toast.error("Failed to fetch chapters");
    }
  };

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/courses/notes/${selectedChapter}`);
      setNotes(res.data);
    } catch (error) {
      toast.error("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingNote) {
        await API.put(`/admin/notes/${editingNote._id}`, formData);
        toast.success("Note updated successfully");
      } else {
        await API.post("/admin/notes", formData);
        toast.success("Note created successfully");
      }
      fetchNotes();
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await API.delete(`/admin/notes/${id}`);
        toast.success("Note deleted successfully");
        fetchNotes();
      } catch (error) {
        toast.error("Failed to delete note");
      }
    }
  };

  const openModal = (note = null) => {
    if (note) {
      setEditingNote(note);
      setFormData({
        title: note.title,
        chapterId: note.chapterId,
        pdfUrl: note.pdfUrl,
        description: note.description || "",
        fileSize: note.fileSize || "",
        order: note.order || 0,
      });
    } else {
      setEditingNote(null);
      setFormData({
        title: "",
        chapterId: selectedChapter,
        pdfUrl: "",
        description: "",
        fileSize: "",
        order: 0,
      });
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingNote(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Notes Management</h1>
        <button
          onClick={() => openModal()}
          disabled={!selectedChapter}
          className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + Add Note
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

        <div>
          <label className="block text-slate-300 mb-2">Select Chapter</label>
          <select
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            className="w-full md:w-96 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="">Select Chapter</option>
            {chapters.map((chapter) => (
              <option key={chapter._id} value={chapter._id}>
                {chapter.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center text-white">Loading...</div>
      ) : (
        <div className="space-y-4">
          {notes.map((note) => (
            <div key={note._id} className="bg-slate-800 rounded-xl p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{note.title}</h3>
                  {note.description && <p className="text-slate-400 mb-2">{note.description}</p>}
                  {note.pdfUrl && (
                    <a
                      href={note.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 text-sm inline-flex items-center space-x-1"
                    >
                      <span>📄</span>
                      <span>View PDF</span>
                    </a>
                  )}
                  {note.fileSize && (
                    <p className="text-slate-500 text-sm mt-2">Size: {(note.fileSize / 1024 / 1024).toFixed(2)} MB</p>
                  )}
                  {note.order !== undefined && (
                    <p className="text-slate-500 text-sm">Order: {note.order}</p>
                  )}
                </div>
                <div className="flex space-x-3 ml-4">
                  <button
                    onClick={() => openModal(note)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {notes.length === 0 && selectedChapter && (
            <div className="text-center text-slate-400 py-8">No notes found for this chapter</div>
          )}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingNote ? "Edit Note" : "Add Note"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-300 mb-2">Note Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-2">Chapter</label>
            <select
              value={formData.chapterId}
              onChange={(e) => setFormData({ ...formData, chapterId: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              required
            >
              <option value="">Select Chapter</option>
              {chapters.map((chapter) => (
                <option key={chapter._id} value={chapter._id}>
                  {chapter.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-300 mb-2">PDF URL</label>
            <input
              type="url"
              value={formData.pdfUrl}
              onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              placeholder="https://example.com/note.pdf"
              required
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
            <label className="block text-slate-300 mb-2">File Size (Bytes) - Optional</label>
            <input
              type="number"
              value={formData.fileSize}
              onChange={(e) => setFormData({ ...formData, fileSize: parseInt(e.target.value) })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              placeholder="0"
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