import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/ticket/${id}`)
      .then((res) => res.json())
      .then((data) => setTicket(data));
  }, [id]);

  if (!ticket) return <div>Loading...</div>;

  return (
    <div>
      <h2>{ticket.title}</h2>
      <p>{ticket.description}</p>
    </div>
  );
}

export default TicketDetail;
