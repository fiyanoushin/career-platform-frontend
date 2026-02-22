import { useState } from "react";
import { getCourseRecommendations } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";

const CourseRecommendations = ({ skillGapId }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCourses = async () => {
    if (!skillGapId) return;

    try {
      setLoading(true);
      setError("");

      const res = await getCourseRecommendations(skillGapId);

      const coursesArray = res.data.recommended_courses || [];

      setCourses(coursesArray);
    } catch (err) {
      setError("Failed to fetch course recommendations.");
    } finally {
      setLoading(false);
    }
  };

  if (!skillGapId) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
      <h2 className="text-lg font-semibold mb-4">
        Course Recommendations
      </h2>

      <button
        onClick={fetchCourses}
        className="bg-black text-white px-4 py-2 rounded mb-4"
      >
        Get Courses
      </button>

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500">{error}</p>}

      {courses.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          {courses.map((course, index) => (
            <div key={index} className="border p-4 rounded-lg">
              <h3 className="font-semibold">
                {course.title}
              </h3>

              <p className="text-sm text-gray-600">
                Provider: {course.provider}
              </p>

              <p className="text-sm text-gray-600">
                Skill: {course.skill}
              </p>

              {course.url && (
                <a
                  href={course.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 text-sm mt-2 inline-block"
                >
                  View Course
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseRecommendations;