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
    const res = await fetch(`http://localhost:5000/update_ticket/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    alert(data.message || "Ticket updated");
  };

  return (
    <form onSubmit={handleUpdate}>
      <h2>Update Ticket</h2>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        required
      />
      <button type="submit">Update</button>
    </form>
  );
}

export default UpdateTicket;
