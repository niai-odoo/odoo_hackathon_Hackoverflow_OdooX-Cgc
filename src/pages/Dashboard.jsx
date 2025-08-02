import { useEffect, useState } from 'react';

function Dashboard() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/tickets')
      .then(res => res.json())
      .then(data => setTickets(data));
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {tickets.map(ticket => (
        <div key={ticket.id}>
          <h4>{ticket.title}</h4>
          <p>{ticket.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;