
import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggle, onDelete, onEdit, onImportant }) {
if (tasks.length === 0) return <p>No tasks yet</p>;

return tasks.map((task) => ( <TaskItem
   key={task.id}
   task={task}
   onToggle={onToggle}
   onDelete={onDelete}
   onEdit={onEdit}
   onImportant={onImportant}
 />
));
}

export default TaskList;
