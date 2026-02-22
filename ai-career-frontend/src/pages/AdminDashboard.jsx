import { useEffect, useState } from "react";
import { getAdminMetrics } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await getAdminMetrics();
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-8 grid md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-sm text-gray-500">Total Resumes</h2>
        <p className="text-3xl font-bold mt-2">
          {data?.total_resumes}
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-sm text-gray-500">Total Skill Gaps</h2>
        <p className="text-3xl font-bold mt-2">
          {data?.total_skill_gaps}
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-sm text-gray-500">
          Total Job Recommendations
        </h2>
        <p className="text-3xl font-bold mt-2">
          {data?.total_job_recommendations}
        </p>
      </div>
    </div>
  );
}

export default AdminDashboard;