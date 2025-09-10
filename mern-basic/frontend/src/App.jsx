import React, { useEffect, useState } from 'react';

const API = '/api/notes';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchNotes(); }, []);

  async function fetchNotes() {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setNotes(data);
    } catch (e) {
      console.error('fetch error', e);
    } finally {
      setLoading(false);
    }
  }

  async function addNote(e) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const newNote = await res.json();
      setNotes(prev => [newNote, ...prev]);
      setText('');
    } catch (e) {
      console.error('save error', e);
    }
  }

  return (
    <div className="app">
      <div className="card">
        <h1>Minimal MERN — Notes</h1>
        <form onSubmit={addNote} className="note-form">
          <input value={text} onChange={e => setText(e.target.value)} placeholder="Write a note..." />
          <button type="submit">Add</button>
        </form>
        {loading ? <p>Loading...</p> : (
          notes.length === 0 ? <p>No notes yet.</p> : (
            <ul className="notes">
              {notes.map(n => (
                <li key={n._id}>
                  <div className="note-text">{n.text}</div>
                  <div className="note-meta">{new Date(n.createdAt).toLocaleString()}</div>
                </li>
              ))}
            </ul>
          )
        )}
      </div>
    </div>
  );
}
