import { useReducer } from "react";
import AddTask from "./Components/AddTask/AddTask";
import Tasklist from "./Components/TaskList/TaskList";

export default function App() {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  function handleAddTask(text) {
    dispatch({
      type: "added",
      id: nextId++,
      text,
    });
  }
  function handleDeleteTask(taskId) {
    dispatch({
      type: "deleted",
      id: taskId,
    });
  }
  function handleChangeTask(task) {
    dispatch({
      type: "changed",
      task: task,
    });
  }

  return (
    <>
      <h1 className="text-2xl font-bold text-amber-50 mb-4 select-none">
        To Do
      </h1>
      <AddTask onAddTask={handleAddTask} />
      <Tasklist
        onChangeTask={handleChangeTask}
        onDeleteTask={handleDeleteTask}
        tasks={tasks}
      />
    </>
  );
}
function taskReducer(tasks, action) {
  switch (action.type) {
    case "added": {
      return [...tasks, { id: action.id, text: action.text, done: false }];
    }
    case "deleted": {
      return tasks.filter((t) => t.id !== action.id);
    }
    case "changed": {
      return tasks.map((task) => {
        if (task.id === action.task.id) {
          return action.task;
        } else {
          return task;
        }
      });
    }
    default: {
      throw Error("Unknown action" + action.type);
    }
  }
}
let nextId = 3;
const initialTasks = [
  { id: 0, text: "React", done: true },
  { id: 1, text: "Trade", done: false },
  { id: 2, text: "Project", done: false },
];
