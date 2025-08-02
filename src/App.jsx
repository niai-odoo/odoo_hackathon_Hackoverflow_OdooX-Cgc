import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Categories from "./pages/Categories";
import CreateTicket from "./pages/CreateTicket";
import TicketDetail from "./pages/TicketDetail";
import UpdateTicket from "./pages/UpdateTicket";

function App() {
  return (
    <Router>
      <Navbar /> {/* Globally visible on all pages */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/create-ticket" element={<CreateTicket />} />
        <Route path="/ticket/:id" element={<TicketDetail />} />
        <Route path="/update-ticket/:id" element={<UpdateTicket />} />
      </Routes>
    </Router>
  );
}

export default App;
