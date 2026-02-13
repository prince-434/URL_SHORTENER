import { useState } from "react";
import API from "../api/axios";

const UrlForm = ({ onShortened }) => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/api/url/shorten", {
        originalUrl: originalUrl,
        expiryDays: 5
      });

      onShortened(res.data.shortUrl);
      setOriginalUrl("");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submitHandler} className="space-y-4">
      <input
        type="url"
        placeholder="Paste your long URL here..."
        className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 placeholder-stone-400"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        required
      />

      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}

      <button
        disabled={loading}
        className="w-full bg-stone-800 text-white py-2 rounded-md hover:bg-stone-900 disabled:opacity-50 transition"
      >
        {loading ? "Shortening..." : "Shorten URL"}
      </button>
    </form>
  );
};

export default UrlForm;
