import { useState } from "react";
export default function Tasklist({ tasks, onChangeTask, onDeleteTask }) {
  return (
    <ul className="flex flex-col p-4 bg">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onChange={onChangeTask}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}

function Task({ task, onChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  let taskContent;
  if (isEditing) {
    taskContent = (
      <li className="p-1 text-amber-50 text-lg">
        <input
          className="input"
          value={task.text}
          onChange={(e) => {
            onChange({ ...task, text: e.target.value });
          }}
        />
        <button className="button" onClick={() => setIsEditing(false)}>
          Save
        </button>
      </li>
    );
  } else {
    taskContent = (
      <li className="p-1 text-amber-50 text-lg">
        <span
          className={`cursor-pointer hover:font-bold ${
            task.done ? "line-through opacity-60" : ""
          } transition-all duration-150`}
        >
          {task.text}
        </span>

        <button className="button" onClick={() => setIsEditing(true)}>
          Edit
        </button>
      </li>
    );
  }
  return (
    <label className="select-none flex items-center">
      <input
        className="sr-only"
        type="checkbox"
        checked={task.done}
        onChange={(e) => {
          onChange({ ...task, done: e.target.checked });
        }}
      />
      <div
        className={`w-7 h-7 mr-3 cursor-pointer rounded-lg border-2 flex items-center justify-center transition-all duration-200
        ${
          task.done
            ? "bg-amber-50 border-amber-50"
            : "border-amber-50 hover:bg-stone-600"
        }`}
      >
        {task.done && (
          <svg
            className="w-5 h-5 text-stone-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </div>
      {taskContent}
      <button
        className="button"
        onClick={() => {
          onDelete(task.id);
        }}
      >
        Delete
      </button>
    </label>
  );
}
