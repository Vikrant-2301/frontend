// src/components/admin/dashboard/Sidebar.jsx
import React from "react";
import { Button } from "@/components/ui/button";

function Sidebar({ email, role, currentView, setCurrentView, onLogout }) {
  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col p-4 shadow-lg overflow-y-auto">
      <div className="flex items-center mb-6">
        <span className="text-2xl font-semibold">Admin Panel</span>
      </div>
      <nav className="flex-grow">
        <ul className="space-y-2">
          <li>
            <a
              href="#"
              onClick={() => setCurrentView("home")}
              className={`flex items-center p-2 rounded-md transition-colors duration-200 ${
                currentView === "home"
                  ? "bg-gray-700 text-white"
                  : "hover:bg-gray-700"
              }`}
            >
              {/* Home Icon */}
              <svg
                className="w-5 h-5 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                {" "}
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>{" "}
              </svg>
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={() => setCurrentView("users")}
              className={`flex items-center p-2 rounded-md transition-colors duration-200 ${
                currentView === "users"
                  ? "bg-gray-700 text-white"
                  : "hover:bg-gray-700"
              }`}
            >
              {/* Users Icon */}
              <svg
                className="w-5 h-5 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                {" "}
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"></path>{" "}
              </svg>
              Users
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={() => setCurrentView("courses")}
              className={`flex items-center p-2 rounded-md transition-colors duration-200 ${
                currentView === "courses"
                  ? "bg-gray-700 text-white"
                  : "hover:bg-gray-700"
              }`}
            >
              {/* Courses Icon */}
              <svg
                className="w-5 h-5 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                {" "}
                <path d="M7 3a1 1 0 00-1 1v12a1 1 0 001 1h6a1 1 0 001-1V4a1 1 0 00-1-1H7zM4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"></path>{" "}
              </svg>
              Courses
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={() => setCurrentView("posts")}
              className={`flex items-center p-2 rounded-md transition-colors duration-200 ${
                currentView === "posts"
                  ? "bg-gray-700 text-white"
                  : "hover:bg-gray-700"
              }`}
            >
              {/* Posts Icon */}
              <svg
                className="w-5 h-5 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                {" "}
                <path d="M17 12h-4v4h-2v-4H7v-2h4V6h2v4h4v2z"></path>{" "}
                <path
                  fillRule="evenodd"
                  d="M2 10a8 8 0 1116 0 8 8 0 01-16 0zm8-6a6 6 0 100 12 6 6 0 000-12z"
                  clipRule="evenodd"
                ></path>{" "}
              </svg>
              Posts
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={() => setCurrentView("certifications")}
              className={`flex items-center p-2 rounded-md transition-colors duration-200 ${
                currentView === "certifications"
                  ? "bg-gray-700 text-white"
                  : "hover:bg-gray-700"
              }`}
            >
              {/* Certificates Icon */}
              <svg
                className="w-5 h-5 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                {" "}
                <path d="M9 2a1 1 0 00-.894.553L7.382 4H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm0 4a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm0 4a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1z"></path>{" "}
              </svg>
              Certificates
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={() => setCurrentView("registrations")}
              className={`flex items-center p-2 rounded-md transition-colors duration-200 ${
                currentView === "registrations"
                  ? "bg-gray-700 text-white"
                  : "hover:bg-gray-700"
              }`}
            >
              {/* Registration Icon */}
              <svg
                className="w-5 h-5 mr-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                {" "}
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zm-6 9a5 5 0 0110 0v2H3v-2a5 5 0 016-5z"></path>{" "}
              </svg>
              Registration
            </a>
          </li>
        </ul>
      </nav>
      <div className="mt-auto pt-4 border-t border-gray-700">
        <div className="flex items-center space-x-3">
          <img
            src="https://github.com/mdo.png"
            alt="Admin Avatar"
            className="w-8 h-8 rounded-full"
          />
          <div>
            <div className="font-medium text-white break-all">{email}</div>
            <div className="text-sm text-gray-400 capitalize">{role}</div>
          </div>
        </div>
        <Button
          onClick={onLogout}
          className="mt-4 w-full text-left p-2 rounded-md bg-red-600 hover:bg-red-700 transition-colors duration-200"
        >
          Sign out
        </Button>
      </div>
    </aside>
  );
}

export default Sidebar;
