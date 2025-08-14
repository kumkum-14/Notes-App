import React, { useState } from 'react';

function Note({ note, deleteNote, updateNote }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    const handleUpdate = () => {
        updateNote(note._id, { title, content });
        setIsEditing(false);
    };

    return (
        <div style={{ border: '1px solid black', padding: '10px', marginBottom: '10px' }}>
            {isEditing ? (
                <>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} />
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} />
                    <button onClick={handleUpdate}>Save</button>
                    <button onClick={() => setIsEditing(false)}>Cancel</button>
                </>
            ) : (
                <>
                    <h3>{note.title}</h3>
                    <p>{note.content}</p>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                    <button onClick={() => deleteNote(note._id)}>Delete</button>
                </>
            )}
        </div>
    );
}

export default Note;
