import { useState } from 'react';

function CreateTicket() {
  const [ticket, setTicket] = useState({ title: '', description: '', category_id: '' });

  const handleChange = (e) => setTicket({ ...ticket, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/create_ticket', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ticket)
    });
    const data = await res.json();
    alert(data.message || 'Ticket created');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Ticket</h2>
      <input name="title" value={ticket.title} onChange={handleChange} placeholder="Title" required />
      <textarea name="description" value={ticket.description} onChange={handleChange} placeholder="Description" required />
      <input name="category_id" value={ticket.category_id} onChange={handleChange} placeholder="Category ID" required />
      <button type="submit">Create</button>
    </form>
  );
}

export default CreateTicket;