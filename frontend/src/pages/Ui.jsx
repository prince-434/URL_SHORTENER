import { useState } from "react";
import { Check, Copy, Link as LinkIcon } from "lucide-react";
import UrlForm from "../components/UrlForm";
import LogoutButton from "../components/Logout";

const Dashboard = () => {
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative px-4">

      <div className="absolute top-4 right-4 z-50">
        <LogoutButton />
      </div>

     
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-2xl">

          <div className="flex items-center justify-center gap-2 mb-6">
            <LinkIcon className="text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-800">
              URL Shortener
            </h1>
          </div>

          <UrlForm onShortened={setShortUrl} />

          {shortUrl && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg animate-fadeIn">
              <p className="text-xs uppercase text-green-700 font-semibold">
                Your Short URL
              </p>

              <div className="flex items-center justify-between gap-3 mt-2">
                <a
                  href={shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium underline break-all hover:text-blue-800 transition"
                >
                  {shortUrl}
                </a>

                <button
                  onClick={copyToClipboard}
                  className={`flex items-center gap-1 text-sm px-3 py-1.5 rounded transition ${
                    copied
                      ? "bg-green-600 text-white"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
