"use client";
import React, { useState } from "react";
import { course, courseDetails } from "../data";

const CourseList = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleExplore = (id) => {
    const details = courseDetails.find((cd) => cd.id === id);
    setSelectedCourse(details);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10">
      <h1 className="text-3xl md:text-4xl font-bold mb-10">
        Welcome To CourseZone - Following Courses We Offer
      </h1>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl w-full px-4">
        {course.map((c) => (
          <div
            key={c.id}
            className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6 text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300"
          >
            <div className="text-5xl mb-4 flex justify-center">{c.icon}</div>
            <h2 className="text-xl font-semibold mb-4">{c.title}</h2>
            <button
              onClick={() => handleExplore(c.id)}
              className="px-4 py-2 border border-yellow-400 text-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-gray-900 transition-colors"
            >
              Explore Course
            </button>
          </div>
        ))}
      </div>

      {/* Popup Modal with blurred background */}
      {selectedCourse && (
        <div className="fixed inset-0 flex justify-center items-center z-50 backdrop-blur-sm bg-black/70">
          <div className="bg-white text-gray-900 p-6 rounded-xl shadow-2xl w-96 relative">
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-lg font-bold"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-2">
              {selectedCourse.title}
            </h2>
            <p className="mb-2">
              <span className="font-semibold">Duration:</span>{" "}
              {selectedCourse.duration}
            </p>
            <p className="mb-4">
              <span className="font-semibold">Level:</span>{" "}
              {selectedCourse.level}
            </p>
            <h3 className="font-semibold mb-2">Projects:</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {selectedCourse.projects.map((p) => (
                <li key={p.id}>{p.title}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseList;
