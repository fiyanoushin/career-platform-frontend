import { useState } from "react";
import { getJobRecommendations } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";

const JobRecommendations = ({ resumeId }) => {
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
  try {
    setLoading(true);
    setError("");

    const res = await getJobRecommendations(resumeId, 50);

    console.log("Jobs API Response:", res.data);

    const jobsArray = res.data.recommended_jobs || [];

    setJobs(jobsArray);

  } catch (err) {
    setError("Failed to fetch jobs.");
  } finally {
    setLoading(false);
  }
};

  if (!resumeId) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
      <h2 className="text-lg font-semibold mb-4">Job Recommendations</h2>

      <button
        onClick={fetchJobs}
        className="bg-black text-white px-4 py-2 rounded mb-4"
      >
        Get Jobs
      </button>

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500">{error}</p>}

      {Array.isArray(jobs) && jobs.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          {jobs.map((job, index) => (
            <div key={job.id || index} className="border p-4 rounded-lg">
              <h3 className="font-semibold">{job.title}</h3>
              <p className="text-sm text-gray-600">{job.company}</p>
              <p className="mt-2 text-sm">
                Match:{" "}
                <span className="font-bold">
                  {job.match_percentage}%
                </span>
              </p>
            </div>
          ))}
        </div>
      )}

      {!loading && jobs.length === 0 && (
        <p className="text-sm text-gray-500">
          No job recommendations available.
        </p>
      )}
    </div>
  );
};

export default JobRecommendations;