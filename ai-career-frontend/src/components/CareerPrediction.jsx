import { useState } from "react";
import { predictCareer } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";

const CareerPrediction = ({ resumeId }) => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCareerPrediction = async () => {
    if (!resumeId) return;

    try {
      setLoading(true);
      setError("");

      const res = await predictCareer(resumeId);

      setCareers(res.data.recommended_paths || []);
    } catch (err) {
      setError("Failed to predict career paths.");
    } finally {
      setLoading(false);
    }
  };

  if (!resumeId) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
      <h2 className="text-lg font-semibold mb-4">
        Career Prediction
      </h2>

      <button
        onClick={fetchCareerPrediction}
        className="bg-black text-white px-4 py-2 rounded mb-4"
      >
        Predict Career Paths
      </button>

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500">{error}</p>}

      {careers.length > 0 && (
        <div className="space-y-3">
          {careers.map((career, index) => (
            <div
              key={index}
              className="border p-4 rounded-lg"
            >
              <h3 className="font-semibold">
                {career}
              </h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CareerPrediction;