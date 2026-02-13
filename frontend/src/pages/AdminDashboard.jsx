import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import API from "../api/axios";

const AdminDashboard = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError("Please login as admin to view analytics");
          setLoading(false);
          return;
        }

        const res = await API.get("/api/analytics");
        console.log("Analytics response:", res.data);
        setUrls(res.data?.urls || []);
      } catch (err) {
        console.error("Error fetching analytics:", err);
        console.error("Error details:", err.response);
        setError(err.response?.data?.error || err.response?.data?.message || "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const handleLogout = async () => {
    try {

      await API.post("/api/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl">Loading analytics...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen">
        <div className="text-red-600 text-xl mb-4">{error}</div>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (urls.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="container mx-auto">

          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Admin Analytics Dashboard</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>

          <div className="text-center py-16 bg-white rounded-lg shadow">
            <p className="text-xl text-gray-600">No URLs created yet.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 p-6">
      <div className="container mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-stone-800">Admin Analytics Dashboard</h1>
            <p className="text-stone-500 mt-1">Monitor all shortened URLs and their performance</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-stone-200 text-stone-700 rounded-lg hover:bg-stone-300 transition shadow-sm font-medium"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-stone-100 text-stone-700 border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4 text-left font-semibold">Original URL</th>
                  <th className="py-3 px-4 text-left font-semibold">Short URL</th>
                  <th className="py-3 px-4 text-center font-semibold">Clicks</th>
                  <th className="py-3 px-4 text-center font-semibold">Expires At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {urls.map((url, index) => (
                  <tr
                    key={url._id}
                    className={`hover:bg-stone-50 transition ${index % 2 === 0 ? 'bg-white' : 'bg-stone-50/30'
                      }`}
                  >
                    <td className="py-3 px-4 text-sm text-stone-700 max-w-xs truncate" title={url.originalUrl}>
                      {url.originalUrl}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <code className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs border border-orange-200">
                        localhost:5000/{url.shortUrl}
                      </code>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center justify-center bg-emerald-100 text-emerald-800 font-semibold px-3 py-1 rounded-full text-sm">
                        {url.clickCount}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center text-sm text-stone-500">
                      {url.expiresAt
                        ? new Date(url.expiresAt).toLocaleDateString()
                        : <span className="text-stone-300 italic">Never</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;