import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Note from './components/Note';
import NoteForm from './components/NoteForm';
import logo from './logo.svg';  // move import to top
import './App.css';             // move import to top

function App() {
    const [notes, setNotes] = useState([]);

    const fetchNotes = async () => {
        const res = await axios.get('http://localhost:5000/api/notes');
        setNotes(res.data);
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    // Add note
    const addNote = async (note) => {
        const res = await axios.post('http://localhost:5000/api/notes', note);
        setNotes([...notes, res.data]);
    };

    // Delete note
    const deleteNote = async (id) => {
        await axios.delete(`http://localhost:5000/api/notes/${id}`);
        setNotes(notes.filter(note => note._id !== id));
    };

    // Update note
    const updateNote = async (id, updatedNote) => {
        const res = await axios.put(`http://localhost:5000/api/notes/${id}`, updatedNote);
        setNotes(notes.map(note => note._id === id ? res.data : note));
    };

    return (
        <div className="App" style={{ maxWidth: '600px', margin: 'auto', padding: '20px' }}>
            <h1>Notes App</h1>
            <NoteForm addNote={addNote} />
            {notes.map(note => (
                <Note key={note._id} note={note} deleteNote={deleteNote} updateNote={updateNote} />
            ))}
        </div>
    );
}

export default App;
