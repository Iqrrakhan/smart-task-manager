/*import { useState } from "react";

function Sidebar({ lists, setCurrentView, setActiveListId, addList }) {
  const [newList, setNewList] = useState("");

  return (
    <aside className="sidebar">
      <h3>My Lists</h3>

      {lists.map((list) => (
        <button
          key={list.id}
          onClick={() => {
            setActiveListId(list.id);
            setCurrentView("list");
          }}
        >
          {list.name}
        </button>
      ))}

      <input
        placeholder="New list"
        value={newList}
        onChange={(e) => setNewList(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && newList.trim()) {
            addList(newList);
            setNewList("");
          }
        }}
      />

      <hr />

      <button onClick={() => setCurrentView("important")}>
        ⭐ Important
      </button>

      <button onClick={() => setCurrentView("analytics")}>
        📊 Analytics
      </button>

      <button onClick={() => setCurrentView("diary")}>
        📔 Diary
      </button>
    </aside>
  );
}

export default Sidebar;

*/
//figma comin
import { useState } from "react";

function Sidebar({ lists, setCurrentView, setActiveListId, addList,   deleteList,
  currentView, isDarkMode}) {
  const [newList, setNewList] = useState("");

  return (
    <aside className={`w-72 p-6 flex flex-col gap-6 border-r ${isDarkMode ? "bg-sidebar border-slate-800 text-white" : "bg-blue-100 border-blue-300 text-slate-900"}`}>
      <h2 className="text-xl font-semibold">My Lists</h2>
      <div className="flex flex-col gap-2">

    {lists.map((list) => (
    <div
      key={list.id}
      className="flex items-center justify-between group"
    >
      <button
        onClick={() => {
          setActiveListId(list.id);
          setCurrentView("list");
        }}
        className={`text-left px-4 py-3 rounded-xl transition-all duration-300
                        ${isDarkMode 
                          ? "bg-card hover:bg-hoverblue hover:shadow-[0_0_15px_#00ff9f33] hover:border hover:border-accent" 
                          : "bg-white hover:bg-blue-200 border border-blue-300 text-slate-900"
                        }`}
      >
        {list.name}
      </button>

      <button
        onClick={() => deleteList(list.id)}
        className={`opacity-0 group-hover:opacity-100 ml-2 transition ${isDarkMode ? "text-red-400 hover:text-red-300" : "text-red-500 hover:text-red-600"}`}
      >
        🗑️
      </button>
    </div>
    ))}

    
    </div>

      <input
        className={`mt-2 px-4 py-2 rounded-lg border outline-none ${isDarkMode ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-blue-300 text-slate-900"}`}
        placeholder="New list"
        value={newList}
        onChange={(e) => setNewList(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && newList.trim()) {
            addList(newList);
            setNewList("");
          }
        }}
      />

      <div className="mt-auto flex flex-col gap-2">
        <button
          onClick={() => setCurrentView("important")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkMode ? "hover:bg-slate-800" : "hover:bg-blue-200"}`}
        >
          ⭐ Important
        </button>

        <button
          onClick={() => setCurrentView("analytics")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkMode ? "hover:bg-slate-800" : "hover:bg-blue-200"}`}
        >
          📊 Analytics
        </button>

        <button
          onClick={() => setCurrentView("diary")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg ${isDarkMode ? "hover:bg-slate-800" : "hover:bg-blue-200"}`}
        >
          📔 Diary
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
