import React, { useState } from 'react';

function Note({ note, deleteNote, updateNote }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);
    const [category, setCategory] = useState(note.category);

    const handleUpdate = () => {
        updateNote(note._id, { title, content, category });
        setIsEditing(false);
    };

    return (
        <div className="note-card">
            {isEditing ? (
                <>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} />
                    <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} />
                    <button onClick={handleUpdate}>Save</button>
                    <button onClick={() => setIsEditing(false)}>Cancel</button>
                </>
            ) : (
                <>
                    <h3>{title}</h3>
                    <p><strong>Category:</strong> {category}</p>
                    <p>{content}</p>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                    <button onClick={() => deleteNote(note._id)}>Delete</button>
                </>
            )}
        </div>
    );
}

export default Note;
