//////////////////////////////////////////////////////

/*import { useState } from "react";

function TaskItem({ task, onToggle, onDelete, onEdit, onImportant }) {
const [editing, setEditing] = useState(false);
const [text, setText] = useState(task.text);

const save = () => {
if (text.trim()) onEdit(task.id, text);
setEditing(false);
};

return ( <div className="task-item">
<input
type="checkbox"
checked={task.completed}
onChange={() => onToggle(task.id)}
/>

```
  {editing ? (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={save}
      autoFocus
    />
  ) : (
    <span className={task.completed ? "done" : ""}>{task.text}</span>
  )}

  <button onClick={() => setEditing(!editing)}>✏️</button>
  <button onClick={() => onImportant(task.id)}>⭐</button>
  <button onClick={() => onDelete(task.id)}>🗑️</button>
</div>


);
}

export default TaskItem;
*/
//figma design

function TaskItem({ task, tasks, updateTasks }) {
  const toggle = () =>
    updateTasks(tasks.map(t =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    ));

  const toggleImportant = () =>
    updateTasks(tasks.map(t =>
      t.id === task.id ? { ...t, important: !t.important } : t
    ));

  const remove = () =>
    updateTasks(tasks.filter(t => t.id !== task.id));

  return (
    <div className="bg-card p-4 rounded-xl flex items-center justify-between shadow">
      <div className="flex items-center gap-3">
        <input type="checkbox" checked={task.completed} onChange={toggle} />
        <span className={task.completed ? "line-through text-slate-400" : ""}>
          {task.text}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={toggleImportant}>
          {task.important ? "⭐" : "☆"}
        </button>
        <button onClick={remove}>🗑️</button>
      </div>
    </div>
  );
}

export default TaskItem;
