/*import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

function TaskView({ lists, setLists, activeListId }) {
  if (!Array.isArray(lists)) return <p>Loading...</p>;

  const list = lists.find(l => l.id === activeListId);

  if (!list) return <p>No list selected</p>;

  const updateTasks = (tasks) => {
    setLists(
      lists.map(l =>
        l.id === activeListId ? { ...l, tasks } : l
      )
    );
  };

  return (
    <div>
      <h2>{list.name}</h2>

      <TaskInput
        onAdd={(text) =>
          updateTasks([
            ...list.tasks,
            {
              id: Date.now(),
              text,
              completed: false,
              important: false,
            },
          ])
        }
      />

      <TaskList
        tasks={list.tasks}
        onToggle={(id) =>
          updateTasks(
            list.tasks.map(t =>
              t.id === id ? { ...t, completed: !t.completed } : t
            )
          )
        }
        onDelete={(id) =>
          updateTasks(list.tasks.filter(t => t.id !== id))
        }
        onEdit={(id, text) =>
          updateTasks(
            list.tasks.map(t =>
              t.id === id ? { ...t, text } : t
            )
          )
        }
        onImportant={(id) =>
          updateTasks(
            list.tasks.map(t =>
              t.id === id ? { ...t, important: !t.important } : t
            )
          )
        }
      />
    </div>
  );
}

export default TaskView;
*/
//figma design

import TaskInput from "../components/TaskInput";
import TaskItem from "../components/TaskItem";

function TaskView({ lists, setLists, activeListId, isDarkMode }) {
  const activeList = lists.find(l => l.id === activeListId);

  if (!activeList) return <p>No list selected</p>;

  const updateTasks = (tasks) => {
    setLists(lists.map(l =>
      l.id === activeListId ? { ...l, tasks } : l
    ));
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">{activeList.name}</h1>

      <TaskInput
        onAdd={(text) =>
          updateTasks([...activeList.tasks, {
            id: Date.now(),
            text,
            completed: false,
            important: false
          }])
        }
      />

      <div className="mt-6 space-y-3">
        {activeList.tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            tasks={activeList.tasks}
            updateTasks={updateTasks}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskView;
