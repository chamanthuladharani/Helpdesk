// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Dashboard from "./pages/Dashboard";
// import SubmitTicket from "./pages/SubmitTicket";
// import MyTickets from "./pages/MyTickets";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/submit-ticket" element={<SubmitTicket />} />
//         <Route path="/my-tickets" element={<MyTickets />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import SubmitTicket from "./pages/SubmitTicket";
import MyTickets from "./pages/MyTickets";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
import AdminSidebar from "./components/AdminSidebar";   // ✅ moved to top

function App() {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(false);

  return (
    <BrowserRouter>
      <Navbar
        user={user}
        setUser={setUser}
        admin={admin}
        setAdmin={setAdmin}
      />

      <Routes>
        <Route path="/" element={<Login setUser={setUser} setAdmin={setAdmin} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/submit-ticket" element={<SubmitTicket />} />
        <Route path="/my-tickets" element={<MyTickets />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin-sidebar" element={<AdminSidebar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;