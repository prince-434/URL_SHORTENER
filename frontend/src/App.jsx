import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Ui";
import AdminDashboard from "./pages/AdminDashboard";
//import Dashboard from "./pages/Dashboard";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Dashboard" element={<Dashboard/>} />
      <Route path="/AdminDashboard" element={<AdminDashboard/>} />
    </Routes>
  );
}

export default App;
