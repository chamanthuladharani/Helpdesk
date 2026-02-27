// import { useState } from "react";

// export default function SubmitTicket() {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [priority, setPriority] = useState("Medium");

//   const handleSubmit = () => {
//     if (!title || !description) {
//       alert("Please fill all fields");
//       return;
//     }

//     const tickets = JSON.parse(localStorage.getItem("tickets") || "[]");
//     const newTicket = {
//       id: Date.now(),
//       title,
//       description,
//       priority,
//       status: "Open",
//     };
//     tickets.push(newTicket);
//     localStorage.setItem("tickets", JSON.stringify(tickets));
//     alert("Ticket submitted!");
//     setTitle("");
//     setDescription("");
//     setPriority("Medium");
//   };

//   return (
//     <div style={{ width: "400px", margin: "50px auto" }}>
//       <h2>Submit Ticket</h2>
//       <input
//         type="text"
//         placeholder="Issue Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
//       <br /><br />
//       <textarea
//         placeholder="Description"
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//         rows={4}
//         style={{ width: "100%" }}
//       />
//       <br /><br />
//       <select value={priority} onChange={(e) => setPriority(e.target.value)}>
//         <option>High</option>
//         <option>Medium</option>
//         <option>Low</option>
//       </select>
//       <br /><br />
//       <button onClick={handleSubmit}>Submit Ticket</button>
//     </div>
//   );
// }


import "./SubmitTicket.css";

function SubmitTicket() {
  const submit = () => {
    alert("Ticket Submitted (Frontend Only)");
  };

  return (
    <div className="submit-ticket-container">
      <h2>Submit IT Ticket</h2>
      <input type="text" placeholder="Issue Title" />
      <textarea placeholder="Description" rows="4"></textarea>
      <select>
        <option value="">Select Priority</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <input type="text" placeholder="Department" />
      <button onClick={submit}>Submit Ticket</button>
      <p className="note">All fields required. Frontend demo only.</p>
    </div>
  );
}

export default SubmitTicket;