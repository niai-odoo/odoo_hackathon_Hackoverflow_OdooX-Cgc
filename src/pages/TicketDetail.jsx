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

  const containerStyle = {
    width: "500px",
    margin: "30px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    backgroundColor: "#fefefe",
  };

  const labelStyle = {
    fontWeight: "bold",
    marginTop: "10px",
  };

  if (!ticket) {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>Loading...</div>
    );
  }

  return (
    <div style={containerStyle}>
      <h2>{ticket.title}</h2>
      <p style={labelStyle}>Description:</p>
      <p>{ticket.description}</p>

      {ticket.status && (
        <>
          <p style={labelStyle}>Status:</p>
          <p>{ticket.status}</p>
        </>
      )}

      {ticket.created_at && (
        <>
          <p style={labelStyle}>Created At:</p>
          <p>{ticket.created_at}</p>
        </>
      )}
    </div>
  );
}

export default TicketDetail;
