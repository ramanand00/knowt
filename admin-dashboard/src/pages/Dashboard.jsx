// src/pages/Dashboard.jsx
import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { HomeIcon, BookOpenIcon, DocumentTextIcon, ClipboardDocumentListIcon, ArrowLeftOnRectangleIcon } from "@heroicons/react/24/outline";
import Sidebar from "../components/Sidebar";
import Courses from "./Courses";
import Books from "./Books";
import Chapters from "./Chapters";
import Notes from "./Notes";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");
    navigate("/login");
  };

  const menuItems = [
    { name: "Courses", icon: HomeIcon, path: "/dashboard" },
    { name: "Books", icon: BookOpenIcon, path: "/dashboard/books" },
    { name: "Chapters", icon: ClipboardDocumentListIcon, path: "/dashboard/chapters" },
    { name: "Notes", icon: DocumentTextIcon, path: "/dashboard/notes" },
  ];

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar menuItems={menuItems} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-slate-800 border-b border-slate-700">
          <div className="flex justify-between items-center px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-400 hover:text-white lg:hidden"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-slate-400 hover:text-white transition"
              >
                <ArrowLeftOnRectangleIcon className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<Courses />} />
            <Route path="/books" element={<Books />} />
            <Route path="/chapters" element={<Chapters />} />
            <Route path="/notes" element={<Notes />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}