import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Spinner from "../components/Spinner";
import toast from "react-hot-toast";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | completed | pending


  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // FETCH TASKS
  useEffect(() => {
  const fetchData = async () => {
    try {
      const [tasksRes, profileRes] = await Promise.all([
        API.get("/tasks"),
        API.get("/auth/profile"),
      ]);

      setTasks(tasksRes.data);
      setUser(profileRes.data);
    } catch (err) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);


  // CREATE TASK
  const createTask = async () => {
    if (!title.trim()) return;

    setCreating(true);
    try {
      const res = await API.post("/tasks", { title });
      const newTask = res.data.task || res.data;

      setTasks((prev) => [...prev, newTask]);
      setTitle("");
      toast.success("Task added");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add task");
    } finally {
      setCreating(false);
    }
  };
  const toggleTask = async (task) => {
  try {
    const res = await API.put(`/tasks/${task._id}`, {
      completed: !task.completed,
    });

    setTasks((prev) =>
      prev.map((t) =>
        t._id === task._id ? res.data : t
      )
    );

    toast.success("Task updated");
  } catch (err) {
    toast.error("Failed to update task");
  }
};

    


  // DELETE TASK
  const deleteTask = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this task?");
    if (!confirmed) return;

    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
      toast.success("Task deleted");
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.toLowerCase());

  if (filter === "completed") {
    return matchesSearch && task.completed;
  }

  if (filter === "pending") {
    return matchesSearch && !task.completed;
  }

  return matchesSearch; // all
});


  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-4xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
  <div>
    <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
    <p className="text-gray-500 text-sm">
      Manage your tasks efficiently
    </p>
  </div>

  <button
    onClick={logout}
    className="self-start md:self-auto bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
  >
    Logout
  </button>
</div>



        <div className="flex flex-col sm:flex-row gap-3 mb-8">
  <input
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    placeholder="What needs to be done?"
    className="flex-1 border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <button
    onClick={createTask}
    disabled={creating}
    className={`px-6 py-3 rounded-lg text-white font-medium transition
      ${
        creating
          ? "bg-blue-400 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700"
      }
    `}
  >
    {creating ? "Adding..." : "Add Task"}
  </button>
</div>


        {/* SEARCH & FILTER */}
<div className="flex flex-col sm:flex-row gap-3 mb-4">
  <input
    type="text"
    placeholder="Search tasks..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="flex-1 border px-3 py-2 rounded"
  />

  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    className="border px-3 py-2 rounded"
  >
    <option value="all">All</option>
    <option value="completed">Completed</option>
    <option value="pending">Pending</option>
  </select>
</div>


        {/* TASK LIST */}
        {loading ? (
          <Spinner />
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
  <div className="text-6xl mb-4">📋</div>
  <h3 className="text-xl font-semibold text-gray-700 mb-2">
    No tasks yet
  </h3>
  <p className="text-gray-500">
    Add your first task to get started 🚀
  </p>
</div>

        ) : (
          <ul className="space-y-4">
  {filteredTasks.map((task) => (
    <li
      key={task._id}
      className="group bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between
                 hover:bg-white hover:shadow-md transition"
    >
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task)}
          className="h-5 w-5 accent-blue-600 cursor-pointer"
        />

        <span
          className={`text-lg ${
            task.completed
              ? "line-through text-gray-400"
              : "text-gray-800"
          }`}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() => deleteTask(task._id)}
        className="text-sm text-red-500 opacity-0 group-hover:opacity-100 transition hover:underline"
      >
        Delete
      </button>
    </li>
  ))}
</ul>


        )}
      </div>
    </div>
  );
}

export default Dashboard;
