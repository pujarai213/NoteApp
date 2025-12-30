import { useState } from "react";
import NoteAdd from "../components/NoteAdd";

const Home = () => {
  let [notes, setNotes] = useState([]);

  const addNote = (noteText) => {
    setNotes((prev) => [...prev, { id: Date.now(), content: noteText }]);
  };
  return (
    <div>
      <NoteAdd onAddNote={addNote} />
    </div>
  );
};

export default Home;
