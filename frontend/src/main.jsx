import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const API = "http://127.0.0.1:8000";

function App() {
  const [listings, setListings] = useState([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ title:"", description:"", category:"Books", price:"", seller_name:"" });

  async function loadListings() {
    try {
      const response = await fetch(`${API}/api/listings`);
      if (!response.ok) throw new Error("Could not load listings");
      setListings(await response.json());
    } catch {
      setMessage("Start the FastAPI backend to load listings.");
    }
  }

  useEffect(() => { loadListings(); }, []);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function addListing(event) {
    event.preventDefault();
    setMessage("");
    try {
      const response = await fetch(`${API}/api/listings`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ ...form, price:Number(form.price) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail?.[0]?.msg || data.detail || "Could not add listing");
      setForm({ title:"", description:"", category:"Books", price:"", seller_name:"" });
      setMessage("Listing added.");
      loadListings();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function removeListing(id) {
    const response = await fetch(`${API}/api/listings/${id}`, { method:"DELETE" });
    if (response.ok) loadListings();
  }

  return <main>
    <header><p className="eyebrow">IIIT Dharwad • Student community</p><h1>Campus Marketplace</h1>
      <p>Buy and sell useful items within the campus community.</p></header>
    <section className="panel">
      <h2>Post an item</h2>
      <form onSubmit={addListing} className="form">
        <input name="title" placeholder="Item title" value={form.title} onChange={updateField} required minLength="2"/>
        <input name="seller_name" placeholder="Your name" value={form.seller_name} onChange={updateField} required/>
        <select name="category" value={form.category} onChange={updateField}><option>Books</option><option>Electronics</option><option>Furniture</option><option>Other</option></select>
        <input name="price" type="number" min="0.01" step="0.01" placeholder="Price (₹)" value={form.price} onChange={updateField} required/>
        <textarea name="description" placeholder="Short description" value={form.description} onChange={updateField}/>
        <button>Publish listing</button>
      </form>
      {message && <p className="message">{message}</p>}
    </section>
    <section><h2>Available listings</h2><div className="cards">
      {listings.map(item => <article className="card" key={item.id}>
        <span className="tag">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p>
        <strong>₹{Number(item.price).toFixed(2)}</strong><p className="muted">Seller: {item.seller_name}</p>
        <button className="danger" onClick={() => removeListing(item.id)}>Remove listing</button>
      </article>)}
      {listings.length === 0 && <p className="muted">No listings yet. Add the first one.</p>}
    </div></section>
    <footer>Demo project • No real payments or identity verification are enabled.</footer>
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
