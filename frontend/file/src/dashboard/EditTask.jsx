
import React, { useContext, useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, Save } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/authcontext";
import useLogic from "../utility/costume.js";
export default function EditTask() {
  const navigate = useNavigate();
  const{Handle_UpdateTask}=useLogic()
  const { id } = useParams();

  const { task ,getTask} = useContext(AuthContext);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
    status: "pending",
  });

  const [loading, setLoading] = useState(true);

  // Find task using ID and populate form
  useEffect(() => {
    if (!task) return;

    const existingTask = task.find((item) => item._id === id);

    if (existingTask) {
      setForm({
        title: existingTask.title || "",
        description: existingTask.description || "",
        priority: existingTask.priority || "Medium",
        dueDate: existingTask.dueDate
          ? new Date(existingTask.dueDate).toISOString().split("T")[0]
          : "",
        status: existingTask.status || "pending",
      });
    }

    setLoading(false);
  }, [task, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit =  (e) => {
    e.preventDefault();

    // Call your update task API here.

    let update= Handle_UpdateTask(id,form)

    if(update){
      getTask()
      navigate("/dashboard/tasks")
    }
    console.log("Updated Task:", form);
  };

  if (loading) {
    return <p className="p-6 text-center text-slate-500">Loading task...</p>;
  }

  if (!task?.find((item) => item._id === id)) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-800">
          Task not found
        </h2>
        <button
          onClick={() => navigate("/dashboard/tasks")}
          className="mt-4 text-sm font-medium text-indigo-600"
        >
          Back to Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <button
          type="button"
          onClick={() => navigate("/dashboard/tasks")}
          className="mb-5 flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft size={17} />
          Back to Tasks
        </button>

        <h2 className="text-2xl font-bold text-slate-900">Edit Task</h2>
        <p className="mt-1 text-sm text-slate-500">
          Update your task details and manage its progress.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Task Title
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            placeholder="Enter task title"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe your task..."
            className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Priority
            </label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <CalendarDays size={16} />
            Due Date
          </label>
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/dashboard/tasks")}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <Save size={17} />
            Update Task
          </button>
        </div>
      </form>
    </div>
  );
}
