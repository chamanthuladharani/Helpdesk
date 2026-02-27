

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     if (email && password) {
//       navigate("/dashboard");
//     } else {
//       alert("Please fill all fields");
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>IT HelpDesk Login</h2>

//       <input
//         type="email"
//         placeholder="Enter Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <input
//         type="password"
//         placeholder="Enter Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <button onClick={handleLogin}>Login</button>

//       <p className="note">TechServe Solutions</p>
//     </div>
//   );
// }


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     if (!email || !password) {
//       alert("Please fill all fields");
//       return;
//     }


//     // Store login info in localStorage
//     localStorage.setItem("user", JSON.stringify({ email }));

//     alert("Login Successful!");
//     navigate("/dashboard");
//   };

//   return (
//     <div style={{ width: "300px", margin: "50px auto", textAlign: "center" }}>
//       <h2>Login</h2>
//       <input
//         type="email"
//         placeholder="Enter Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <br /><br />
//       <input
//         type="password"
//         placeholder="Enter Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <br /><br />
//       <button onClick={handleLogin}>Login</button>
//     </div>
//   );
// }

import "./Login.css"; // import CSS

function Login({ setUser, setAdmin }) {
  const employeeLogin = () => {
    setUser({ name: "Employee" });
  };

  const adminLogin = () => {
    setAdmin(true);
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <button onClick={employeeLogin}>Login as Employee</button>
      <br /><br />
      <button onClick={adminLogin}>Login as Admin</button>
      <p className="note">Employee/Admin login for demo purposes</p>
    </div>
  );
}

export default Login;