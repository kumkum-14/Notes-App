import React, { useState, useEffect } from 'react';
import api from './api';
import Note from './components/Note';
import NoteForm from './components/NoteForm';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import './App.css';
import { FaMoon, FaSun, FaPlus, FaTimes, FaSignOutAlt } from 'react-icons/fa';

function App() {
  const [notes, setNotes] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showModal, setShowModal] = useState(false);

  const [authed, setAuthed] = useState(!!localStorage.getItem('token'));
  const [showRegister, setShowRegister] = useState(false);

  // Auth handlers
  const handleLoggedIn = () => {
    setAuthed(true);
    // refresh lists after login
    loadCategories();
    loadNotes();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setAuthed(false);
    setNotes([]);
    setCategories([]);
    setSearch('');
    setSelectedCategory('');
  };

  // Data loaders
  const loadNotes = async () => {
    try {
      const res = await api.get('/api/notes', {
        params: { search, category: selectedCategory },
      });
      setNotes(res.data);
    } catch (err) {
      console.error(err);
      // token invalid → force logout
      if (err.response && err.response.status === 401) handleLogout();
    }
  };

  const loadCategories = async () => {
    try {
      const res = await api.get('/api/notes');
      const unique = [...new Set(res.data.map(n => n.category).filter(Boolean))];
      setCategories(unique);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) handleLogout();
    }
  };

  useEffect(() => {
    if (!authed) return;
    loadNotes();
  }, [search, selectedCategory, authed]);

  useEffect(() => {
    if (!authed) return;
    loadCategories();
  }, [authed]);

  const addNote = async (note) => {
    await api.post('/api/notes', note);
    setShowModal(false);
    await loadNotes();
    await loadCategories();
  };

  const updateNote = async (id, updatedNote) => {
    await api.put(`/api/notes/${id}`, updatedNote);
    await loadNotes();
  };

  const deleteNote = async (id) => {
    await api.delete(`/api/notes/${id}`);
    await loadNotes();
  };

  // If not authenticated, show Auth screens
  if (!authed) {
    return (
      <div className={darkMode ? 'App dark' : 'App'}>
        <div className="top-bar">
          <h1>Notes App</h1>
          <div className="top-right">
            <button className="icon-btn" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
          </div>
        </div>

        <div className="auth-wrapper">
          {showRegister ? (
            <Register switchToLogin={() => setShowRegister(false)} />
          ) : (
            <Login onLoggedIn={handleLoggedIn} switchToRegister={() => setShowRegister(true)} />
          )}
        </div>
      </div>
    );
  }

  // Authenticated app
  return (
    <div className={darkMode ? 'App dark' : 'App'}>
      <div className="top-bar">
        <h1>Notes App</h1>
        <div className="top-right">
          <button className="icon-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
          <button className="add-btn" onClick={() => setShowModal(true)}>
            <FaPlus /> Add Note
          </button>
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <FaSignOutAlt />
          </button>
        </div>
      </div>

      <div className="filter-row">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Modal for Add Note */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowModal(false)}>
              <FaTimes />
            </button>
            <NoteForm addNote={addNote} />
          </div>
        </div>
      )}

      <div className="notes-container">
        {notes.map(note => (
          <Note
            key={note._id}
            note={note}
            deleteNote={deleteNote}
            updateNote={updateNote}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
