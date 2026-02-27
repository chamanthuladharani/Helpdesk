
// import { useState, useEffect } from "react";

// export default function MyTickets() {
//   const [tickets, setTickets] = useState([]);

//   useEffect(() => {
//     const storedTickets = JSON.parse(localStorage.getItem("tickets") || "[]");
//     setTickets(storedTickets);
//   }, []);

//   return (
//     <div style={{ width: "600px", margin: "50px auto" }}>
//       <h2>My Tickets</h2>
//       {tickets.length === 0 ? (
//         <p>No tickets submitted yet.</p>
//       ) : (
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Title</th>
//               <th>Priority</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {tickets.map((t) => (
//               <tr key={t.id}>
//                 <td>{t.id}</td>
//                 <td>{t.title}</td>
//                 <td>{t.priority}</td>
//                 <td>{t.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

import "./MyTickets.css";

function MyTickets() {
  return (
    <div className="my-tickets-container">
      <h2>My Tickets</h2>

      {/* Example Ticket Card */}
      <div className="ticket-card">
        <p><strong>Ticket ID:</strong> 1</p>
        <p><strong>Issue:</strong> Network Down</p>
        <p><strong>Status:</strong> Open</p>
      </div>

      <div className="ticket-card">
        <p><strong>Ticket ID:</strong> 2</p>
        <p><strong>Issue:</strong> Software Installation</p>
        <p><strong>Status:</strong> In Progress</p>
      </div>
    </div>
  );
}

export default MyTickets;