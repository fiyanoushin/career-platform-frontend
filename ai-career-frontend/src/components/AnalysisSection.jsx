import { useState } from "react";
import { analyzeResume } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";

const AnalysisSection = ({ resumeId }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await analyzeResume(resumeId);
      setResult(res.data);
    } catch (err) {
      setError("Failed to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  if (!resumeId) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
      <h2 className="text-lg font-semibold mb-4">AI Analysis</h2>

      <button
        onClick={handleAnalyze}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Run Analysis
      </button>

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500 mt-4">{error}</p>}

    {result && (
  <div className="mt-4 p-4 bg-green-100 text-green-700 rounded-lg">
    Resume analyzed successfully.
  </div>
)}
    </div>
  );
};

export default AnalysisSection;