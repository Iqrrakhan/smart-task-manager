import { useEffect, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import TaskView from "./views/TaskView";
import AnalyticsView from "./views/AnalyticsView";
import DiaryView from "./views/DiaryView";
import ImportantView from "./views/ImportantView";

const STORAGE_KEY = "smart-task-manager-data";

function App() {
  const [currentView, setCurrentView] = useState("list");
  const [activeListId, setActiveListId] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const [lists, setLists] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [{ id: 1, name: "My Tasks", tasks: [] }];
    }

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed.lists)
      ? parsed.lists
      : [{ id: 1, name: "My Tasks", tasks: [] }];
  });

  const [diaryText, setDiaryText] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return "";
    const parsed = JSON.parse(saved);
    return parsed.diaryText ?? "";
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ lists, diaryText })
    );
  }, [lists, diaryText]);

  const addList = (name) => {
    setLists([
      ...lists,
      { id: Date.now(), name, tasks: [] }
    ]);
  };
  
  // delete list + handle edge cases

  const deleteList = (id) => {
  const updated = lists.filter(list => list.id !== id);

  // prevent empty state
  if (updated.length === 0) {
    setLists([{ id: 1, name: "My Tasks", tasks: [] }]);
    setActiveListId(1);
  } else {
    setLists(updated);

    // if deleted active list → switch to first
    if (id === activeListId) {
      setActiveListId(updated[0].id);
    }
  }
};

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

/*
  return (
    <div className="layout">
      <Header />
      <Sidebar
        lists={lists}
        setCurrentView={setCurrentView}
        setActiveListId={setActiveListId}
        addList={addList}
      />

      <main className="content">
        {currentView === "list" && (
          <TaskView
            lists={lists}
            setLists={setLists}
            activeListId={activeListId}
          />
        )}

        {currentView === "analytics" && (
          <AnalyticsView lists={lists} />
        )}

        {currentView === "diary" && (
          <DiaryView
            diaryText={diaryText}
            setDiaryText={setDiaryText}
          />
        )}

        {currentView === "important" && (
          <ImportantView lists={lists} />
        )}
      </main>
    </div>
  );*/


//figma desining
return (
  <div className={`flex flex-col h-screen ${isDarkMode ? "bg-bg text-white" : "bg-blue-50 text-slate-900"}`}>
    <div className="flex flex-1">
      <Sidebar
        lists={lists}
        setCurrentView={setCurrentView}
        setActiveListId={setActiveListId}
        addList={addList}
        deleteList={deleteList}
        currentView={currentView}
        isDarkMode={isDarkMode}
      />
      

      <main className={`flex-1 p-8 overflow-y-auto ${isDarkMode ? "bg-bg" : "bg-blue-50"}`}>
        {currentView === "list" && (
          <TaskView
            lists={lists}
            setLists={setLists}
            activeListId={activeListId}
            isDarkMode={isDarkMode}
          />
        )}

        {currentView === "analytics" && <AnalyticsView lists={lists} isDarkMode={isDarkMode} />}
        {currentView === "diary" && (
          <DiaryView diaryText={diaryText} setDiaryText={setDiaryText} isDarkMode={isDarkMode} />
        )}
        {currentView === "important" && <ImportantView lists={lists} isDarkMode={isDarkMode} />}
      </main>
    </div>

    <Footer isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
  </div>
);


}

export default App;










