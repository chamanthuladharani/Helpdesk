// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const navigate = useNavigate();

//   const handleSignup = () => {
//     if (!name || !email) {
//       alert("Please fill all fields");
//       return;
//     }

//     // Store user in localStorage
//     localStorage.setItem("user", JSON.stringify({ name, email }));

//     alert("Signup Successful!");
//     navigate("/dashboard");
//   };

//   return (
//     <div style={{ width: "300px", margin: "50px auto", textAlign: "center" }}>
//       <h2>Signup</h2>
//       <input
//         type="text"
//         placeholder="Enter Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />
//       <br /><br />
//       <input
//         type="email"
//         placeholder="Enter Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <br /><br />
//       <button onClick={handleSignup}>Signup</button>
//     </div>
//   );
// }


import "./Signup.css";

function Signup() {
  const register = () => {
    alert("Employee Registered (Frontend Only)");
  };

  return (
    <div className="signup-container">
      <h2>Employee Signup</h2>
      <input type="text" placeholder="Name" />
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <input type="text" placeholder="Department" />
      <input type="text" placeholder="Employee ID" />
      <button onClick={register}>Register</button>
      <p className="note">All fields required. Frontend only demo.</p>
    </div>
  );
}

export default Signup;