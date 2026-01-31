import { useState } from "react";

export default function AddTask({ onAddTask }) {
  const [text, setText] = useState("");
  return (
    <div className="flex select-none">
      <input
        className="input"
        placeholder="what to do?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        disabled={!text.trim()}
        className="button"
        onClick={() => {
          onAddTask(text);
          setText("");
        }}
      >
        Add
      </button>
    </div>
  );
}
