import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Note from './components/Note';
import NoteForm from './components/NoteForm';
import './App.css';
import { FaMoon, FaSun, FaPlus, FaTimes } from 'react-icons/fa';

function App() {
    const [notes, setNotes] = useState([]);
    const [darkMode, setDarkMode] = useState(false);
    const [search, setSearch] = useState('');
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/notes', {
                    params: { search, category: selectedCategory }
                });
                setNotes(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchNotes();
    }, [search, selectedCategory]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/notes');
                const uniqueCategories = [...new Set(res.data.map(note => note.category).filter(Boolean))];
                setCategories(uniqueCategories);
            } catch (err) {
                console.error(err);
            }
        };
        fetchCategories();
    }, []);

    const addNote = async (note) => {
        await axios.post('http://localhost:5000/api/notes', note);
        setShowModal(false);
        const resNotes = await axios.get('http://localhost:5000/api/notes', {
            params: { search, category: selectedCategory }
        });
        setNotes(resNotes.data);

        const resCategories = await axios.get('http://localhost:5000/api/notes');
        const uniqueCategories = [...new Set(resCategories.data.map(note => note.category).filter(Boolean))];
        setCategories(uniqueCategories);
    };

    const updateNote = async (id, updatedNote) => {
        await axios.put(`http://localhost:5000/api/notes/${id}`, updatedNote);
        const resNotes = await axios.get('http://localhost:5000/api/notes', {
            params: { search, category: selectedCategory }
        });
        setNotes(resNotes.data);
    };

    const deleteNote = async (id) => {
        await axios.delete(`http://localhost:5000/api/notes/${id}`);
        const resNotes = await axios.get('http://localhost:5000/api/notes', {
            params: { search, category: selectedCategory }
        });
        setNotes(resNotes.data);
    };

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
                    <Note key={note._id} note={note} deleteNote={deleteNote} updateNote={updateNote} />
                ))}
            </div>
        </div>
    );
}

export default App;
