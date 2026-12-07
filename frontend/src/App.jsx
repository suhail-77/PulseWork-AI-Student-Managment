import { useEffect, useState } from "react";
import {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  summarizeTasks,
} from "./api/client";

export default function App() {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMsg, setAuthMsg] = useState("");

  const [tasks, setTasks] = useState([]);
  const [taskMsg, setTaskMsg] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [aiMsg, setAiMsg] = useState("");
  const [aiBusy, setAiBusy] = useState(false);

  const loadUser = async () => {
    try {
      const { data } = await getMe();
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoadingUser(false);
    }
  };

  const loadTasks = async () => {
    setTaskMsg("");
    try {
      const { data } = await getTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setTaskMsg(err.response?.data?.message || "Could not load tasks.");
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    if (user) {
      loadTasks();
    } else {
      setTasks([]);
      setSummary("");
    }
  }, [user]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthMsg("");
    try {
      const { data } = isRegister
        ? await registerUser({ name, email, password })
        : await loginUser({ email, password });
      setUser(data.user);
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setAuthMsg(err.response?.data?.message || "Oops! That did not work.");
    }
  };

  const handleLogout = async () => {
    await logoutUser().catch(() => {});
    setUser(null);
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setTaskMsg("");
    try {
      const { data } = await createTask({
        title: title.trim(),
        description: description.trim(),
        status: "Pending",
      });
      setTasks((prev) => [data, ...prev]);
      setTitle("");
      setDescription("");
    } catch (err) {
      setTaskMsg(err.response?.data?.message || "Could not add task.");
    }
  };

  const handleStatusChange = async (id, status) => {
    setTaskMsg("");
    try {
      const { data } = await updateTask(id, { status });
      setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      setTaskMsg(err.response?.data?.message || "Could not update task.");
    }
  };

  const handleDelete = async (id) => {
    setTaskMsg("");
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setTaskMsg(err.response?.data?.message || "Could not delete task.");
    }
  };

  const handleSummarize = async (useCustom) => {
    setAiMsg("");
    setSummary("");
    setAiBusy(true);
    try {
      const payload = useCustom
        ? { taskText: notes.trim() }
        : {
            tasks: tasks.map((t) => ({
              title: t.title,
              status: t.status,
              description: t.description,
            })),
          };
      const { data } = await summarizeTasks(payload);
      setSummary(data.summary || "Done!");
    } catch (err) {
      setAiMsg(err.response?.data?.message || "AI could not summarize right now.");
    } finally {
      setAiBusy(false);
    }
  };

  if (loadingUser) {
    return <div className="page">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="box auth-box">
        <h1>{isRegister ? "Make an Account" : "Sign In"}</h1>
        <p>Welcome! Enter your details below.</p>

        {authMsg && <div className="msg-error">{authMsg}</div>}

        <form onSubmit={handleAuth}>
          {isRegister && (
            <>
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label htmlFor="email">Your Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" style={{ width: "100%", marginTop: 8 }}>
            {isRegister ? "Sign Up" : "Log In"}
          </button>
        </form>

        <div style={{ marginTop: 14, textAlign: "center" }}>
          <button
            type="button"
            className="btn-plain"
            onClick={() => {
              setIsRegister(!isRegister);
              setAuthMsg("");
            }}
          >
            {isRegister ? "I already have an account" : "I need a new account"}
          </button>
        </div>
      </div>
    );
  }

  const isAdmin = user.role === "admin";

  return (
    <div className="page">
      <div className="header">
        <div>
          <strong>Hi, {user.name}!</strong> ({user.role})
        </div>
        <button type="button" className="btn-plain" onClick={handleLogout}>
          Log Out
        </button>
      </div>

      {isAdmin && (
        <div className="box">
          <h2>Add a New Task</h2>
          <form onSubmit={handleAddTask}>
            <label htmlFor="task-title">What needs to be done?</label>
            <input
              id="task-title"
              type="text"
              placeholder="Write task name..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label htmlFor="task-desc">Extra details (optional)</label>
            <input
              id="task-desc"
              type="text"
              placeholder="Any notes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">Add Task</button>
          </form>
        </div>
      )}

      <div className="box">
        <h2>Your Tasks ({tasks.length})</h2>
        {taskMsg && <div className="msg-error">{taskMsg}</div>}

        {tasks.length === 0 ? (
          <p>No tasks yet!</p>
        ) : (
          tasks.map((task) => (
            <div key={task._id} className="task-row">
              <div>
                <strong>{task.title}</strong>
              </div>
              {task.description && <div>{task.description}</div>}
              <div className="task-controls">
                <select
                  aria-label={`Status for ${task.title}`}
                  value={task.status}
                  onChange={(e) => handleStatusChange(task._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                {isAdmin && (
                  <button
                    type="button"
                    className="btn-red"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="box">
        <h2>AI Task Helper</h2>
        <p>Click the button to get a quick summary of your tasks.</p>

        <button
          type="button"
          className="btn-blue"
          disabled={aiBusy || tasks.length === 0}
          onClick={() => handleSummarize(false)}
        >
          {aiBusy ? "Thinking..." : "Summarize My Tasks"}
        </button>

        <label htmlFor="custom-notes" style={{ marginTop: 16 }}>
          Or type your own notes to summarize:
        </label>
        <textarea
          id="custom-notes"
          rows={3}
          placeholder="Type anything here..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <button
          type="button"
          className="btn-blue"
          disabled={aiBusy || !notes.trim()}
          onClick={() => handleSummarize(true)}
        >
          Summarize Notes
        </button>

        {aiMsg && (
          <div className="msg-error" style={{ marginTop: 12 }}>
            {aiMsg}
          </div>
        )}
        {summary && <div className="summary-result">{summary}</div>}
      </div>
    </div>
  );
}
