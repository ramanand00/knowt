// src/pages/Courses.jsx
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import API from "../api/api";
import Modal from "../components/Modal";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    type: "bsc_csit",
    semester: "",
    description: "",
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
    } catch (error) {
      toast.error("Failed to fetch courses");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await API.put(`/admin/courses/${editingCourse._id}`, formData);
        toast.success("Course updated successfully");
      } else {
        await API.post("/admin/courses", formData);
        toast.success("Course created successfully");
      }
      fetchCourses();
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await API.delete(`/admin/courses/${id}`);
        toast.success("Course deleted successfully");
        fetchCourses();
      } catch (error) {
        toast.error("Failed to delete course");
      }
    }
  };

  const openModal = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setFormData({
        title: course.title,
        type: course.type,
        semester: course.semester || "",
        description: course.description || "",
      });
    } else {
      setEditingCourse(null);
      setFormData({
        title: "",
        type: "bsc_csit",
        semester: "",
        description: "",
      });
    }
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingCourse(null);
  };

  if (loading) {
    return <div className="text-center text-white">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Courses Management</h1>
        <button
          onClick={() => openModal()}
          className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg transition"
        >
          + Add Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course._id} className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-2">{course.title}</h3>
            <div className="space-y-2 mb-4">
              <p className="text-slate-400">
                Type: {course.type === "bsc_csit" ? "BSc CSIT" : "Programming"}
              </p>
              {course.semester && (
                <p className="text-slate-400">Semester: {course.semester}</p>
              )}
              {course.description && (
                <p className="text-slate-400 text-sm">{course.description}</p>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => openModal(course)}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(course._id)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingCourse ? "Edit Course" : "Add Course"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-300 mb-2">Course Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-2">Course Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
            >
              <option value="bsc_csit">BSc CSIT</option>
              <option value="programming">Programming Language</option>
            </select>
          </div>

          {formData.type === "bsc_csit" && (
            <div>
              <label className="block text-slate-300 mb-2">Semester (1-8)</label>
              <input
                type="number"
                min="1"
                max="8"
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-slate-300 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition"
            >
              Save
            </button>
            <button
              type="button"
              onClick={closeModal}
              className="flex-1 bg-slate-600 hover:bg-slate-700 text-white py-2 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}