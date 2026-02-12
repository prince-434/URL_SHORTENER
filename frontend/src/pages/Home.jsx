import { useState } from "react";
import LoginForm from "../components/Login";
import RegisterForm from "../components/Register";

const Home = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-6">
      <div className="w-full max-w-3xl flex flex-col items-center gap-6">
        <header className="text-center">
          <h1 className="text-3xl font-extrabold">URL Shortener</h1>
          <p className="text-sm text-gray-500 mt-1">Shorten links and track clicks — fast and simple.</p>
        </header>

        <div className="flex items-center gap-2 bg-white/40 dark:bg-gray-800/40 rounded-full p-1 shadow-sm">
          <button
            onClick={() => setIsLogin(true)}
            className={`px-4 py-2 rounded-full font-medium transition ${isLogin ? 'bg-white shadow' : 'text-gray-600 hover:bg-white/60'}`}>
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`px-4 py-2 rounded-full font-medium transition ${!isLogin ? 'bg-white shadow' : 'text-gray-600 hover:bg-white/60'}`}>
            Register
          </button>
        </div>

        <div className="w-full flex justify-center">
          {isLogin ? <LoginForm /> : <RegisterForm />}
        </div>

        <p className="text-sm text-gray-500 text-center mt-2">
          By continuing you agree to our <span className="text-green-600 font-medium">Terms</span> and <span className="text-green-600 font-medium">Privacy</span>.
        </p>
      </div>
    </div>
  );
};

export default Home;
