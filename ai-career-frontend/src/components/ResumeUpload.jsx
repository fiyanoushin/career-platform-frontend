import { useState } from "react";
import api from "../services/api";
import LoadingSpinner from "./LoadingSpinner";

const ResumeUpload = ({ onResumeCreated }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      const res = await api.post("/resumes/upload/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const resumeId = res.data.resume_id;

      onResumeCreated(resumeId);
      setSuccess(true);
    } catch (err) {
      setError("Resume upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm mb-6">
      <h2 className="text-xl font-semibold mb-6">
        Upload Resume
      </h2>

      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-4"
        />

        <button
          onClick={handleUpload}
          className="bg-black text-white px-6 py-2 rounded-lg"
        >
          Upload Resume
        </button>
      </div>

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500 mt-4">{error}</p>}
      {success && (
        <p className="text-green-600 mt-4">
          Resume uploaded successfully.
        </p>
      )}
    </div>
  );
};

export default ResumeUpload;