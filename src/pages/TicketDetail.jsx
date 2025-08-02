import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
<<<<<<< HEAD
    fetch(http://localhost:5000/ticket/${id})
=======
    fetch(`http://localhost:5000/ticket/${id}`)
>>>>>>> 884dd179e6e7c0dc0b51660098218d17e810882a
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
