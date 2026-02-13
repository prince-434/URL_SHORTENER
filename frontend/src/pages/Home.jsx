import { useState } from "react";
import LoginForm from "../components/Login";
import RegisterForm from "../components/Register";

const Home = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 p-6">
      <div className="w-full max-w-3xl flex flex-col items-center gap-6">
        <header className="text-center">
          <h1 className="text-3xl font-extrabold text-stone-800">URL Shortener</h1>
          <p className="text-sm text-stone-500 mt-1">Shorten links and track clicks — simple and clean.</p>
        </header>

        <div className="flex items-center gap-2 bg-stone-200/50 rounded-full p-1 shadow-sm">
          <button
            onClick={() => setIsLogin(true)}
            className={`px-4 py-2 rounded-full font-medium transition ${isLogin ? 'bg-white shadow text-stone-800' : 'text-stone-500 hover:bg-stone-200'}`}>
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`px-4 py-2 rounded-full font-medium transition ${!isLogin ? 'bg-white shadow text-stone-800' : 'text-stone-500 hover:bg-stone-200'}`}>
            Register
          </button>
        </div>

        <div className="w-full flex justify-center">
          {isLogin ? <LoginForm /> : <RegisterForm />}
        </div>

        <p className="text-sm text-stone-400 text-center mt-2">
          By continuing you agree to our <span className="text-stone-600 font-medium hover:underline cursor-pointer">Terms</span> and <span className="text-stone-600 font-medium hover:underline cursor-pointer">Privacy</span>.
        </p>
      </div>
    </div>
  );
};

export default Home;
