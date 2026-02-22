import { useState } from "react";
import { calculateSkillGap } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";

const SkillGapSection = ({ resumeId, onSkillGapCreated }) => {
  const [dreamJob, setDreamJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSkillGap = async () => {
    if (!dreamJob.trim()) {
      setError("Please enter a dream job.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const res = await calculateSkillGap(resumeId, dreamJob);
      const data = res.data;

      setResult(data);

      if (data?.skill_gap_id) {
        onSkillGapCreated(data.skill_gap_id);
      }
    } catch (err) {
      setError("Skill gap calculation failed.");
    } finally {
      setLoading(false);
    }
  };

  if (!resumeId) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
      <h2 className="text-lg font-semibold mb-4">Skill Gap Analysis</h2>

      <input
        type="text"
        placeholder="Enter your dream job (e.g. Frontend Developer)"
        className="border p-2 rounded w-full mb-4"
        value={dreamJob}
        onChange={(e) => setDreamJob(e.target.value)}
      />

      <button
        onClick={handleSkillGap}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Calculate Skill Gap
      </button>

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500 mt-4">{error}</p>}

      {result && (
        <div className="mt-6 space-y-6">
          
          <div>
            <h3 className="font-semibold mb-2">Your Current Skills</h3>
            <div className="flex flex-wrap gap-2">
              {result.current_skills?.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {result.required_skills?.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-red-600">
              Missing Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.missing_skills?.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default SkillGapSection;