import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function UpdateTicket() {
  const { id } = useParams();
  const [form, setForm] = useState({ title: "", description: "" });

  useEffect(() => {
    fetch(`http://localhost:5000/ticket/${id}`)
      .then((res) => res.json())
      .then((data) =>
        setForm({ title: data.title, description: data.description })
      );
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/ticket/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    alert(data.message || "Ticket updated");
  };

  const containerStyle = {
    width: "500px",
    margin: "30px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    backgroundColor: "#fefefe",
  };

  const inputStyle = {
    display: "block",
    width: "100%",
    marginBottom: "12px",
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  };

  return (
    <form onSubmit={handleUpdate} style={containerStyle}>
      <h2>Update Ticket</h2>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
        style={inputStyle}
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        required
        style={inputStyle}
      />
      <button type="submit" style={{ ...inputStyle, cursor: "pointer" }}>
        Update
      </button>
    </form>
  );
}

export default UpdateTicket;
