import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Board from "./components/Board";
import SprintPanel from "./components/SprintPanel";
import Analytics from "./components/Analytics";
import RiskPanel from "./components/RiskPanel";
import Toast from "./components/Toast";
import ConfirmModal from "./components/ConfirmModal";
import { loadTasks, saveTasks } from "./utils/taskStorage";
import { loadSprints, saveSprints } from "./utils/sprintStorage";
import { loadSession, saveSession, clearSession } from "./utils/authStorage";
import { sampleTasks, sampleSprints } from "./utils/sampleData";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => loadSession());
  const [page, setPage] = useState("dashboard");
  const [tasks, setTasks] = useState(() => loadTasks());
  const [sprints, setSprints] = useState(() => loadSprints());
  const [toast, setToast] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveSprints(sprints);
  }, [sprints]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  function notify(message, type) {
    setToast({ message: message, type: type || "success", id: Date.now() });
  }

  function handleLogin(loggedInUser) {
    saveSession(loggedInUser);
    setUser(loggedInUser);
    setPage("dashboard");
  }

  function handleLogout() {
    clearSession();
    setUser(null);
  }

  function loadSampleData() {
    setTasks(sampleTasks());
    setSprints(sampleSprints());
    notify("Sample data loaded");
  }

  function clearData() {
    setTasks([]);
    setSprints([]);
    setShowClearConfirm(false);
    notify("All data cleared", "info");
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <Navbar
        page={page}
        setPage={setPage}
        user={user}
        onLogout={handleLogout}
        onLoadSample={loadSampleData}
        onClearData={() => setShowClearConfirm(true)}
      />
      <main className="app-main">
        <div className="container">
          {page === "dashboard" && (
            <Dashboard tasks={tasks} sprints={sprints} user={user} setPage={setPage} />
          )}
          {page === "board" && <Board tasks={tasks} setTasks={setTasks} notify={notify} />}
          {page === "sprint" && (
            <SprintPanel
              tasks={tasks}
              setTasks={setTasks}
              sprints={sprints}
              setSprints={setSprints}
              notify={notify}
            />
          )}
          {page === "analytics" && <Analytics tasks={tasks} sprints={sprints} />}
          {page === "risk" && <RiskPanel tasks={tasks} sprints={sprints} />}
        </div>
      </main>
      <Footer />
      <Toast toast={toast} />
      {showClearConfirm && (
        <ConfirmModal
          title="Clear all data?"
          message="This will delete every task and sprint in this browser. This cannot be undone."
          confirmText="Yes, clear"
          onConfirm={clearData}
          onCancel={() => setShowClearConfirm(false)}
        />
      )}
    </div>
  );
}

export default App;
