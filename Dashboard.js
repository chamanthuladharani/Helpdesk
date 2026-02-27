// export default function Dashboard() {
//   return <h2>Welcome to HelpDesk Dashboard</h2>;
// }

// export default function Dashboard() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Welcome to IT HelpDesk</h2>
//       <p>Select an option from the menu</p>
//     </div>
//   );
// }

// export default function Dashboard() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Welcome to IT HelpDesk Dashboard</h2>
//       <p>Click the links above to navigate between pages</p>
//     </div>
//   );
// }

import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h2>Employee Dashboard</h2>
      <p>Welcome! Here you can view your tickets and submit new requests.</p>
    </div>
  );
}

export default Dashboard;


