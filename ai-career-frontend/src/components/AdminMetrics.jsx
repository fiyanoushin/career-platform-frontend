import { useEffect, useState } from "react";
import { getAdminMetrics } from "../services/api";
import LoadingSpinner from "./LoadingSpinner";

const AdminMetrics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      const res = await getAdminMetrics();
      setData(res.data);
      setLoading(false);
    };
    fetchMetrics();
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
      <h2 className="text-lg font-semibold mb-4">Admin Metrics</h2>
      {loading && <LoadingSpinner />}
      {data && (
        <pre className="bg-gray-100 p-4 rounded text-sm">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default AdminMetrics;