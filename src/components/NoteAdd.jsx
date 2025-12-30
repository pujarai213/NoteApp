import React, { useState } from "react";

const NoteAdd = ({ onAddNote }) => {
  let [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!note.trim()) return;

    onAddNote(note);

    setNote("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="note">Note: </label>
        <input
          type="text"
          id="note"
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
          }}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default NoteAdd;
