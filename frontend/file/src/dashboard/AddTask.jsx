import React, { useState } from "react";
import useLogic from "../utility/costume.js";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  ClipboardList,
  Flag,
  Plus,
  AlignLeft,
  Loader2,
} from "lucide-react";

export default function AddTask() {
  const { PostTask ,Handle_GetAllTask} = useLogic();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    status: "pending",
    dueDate: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const post =   PostTask(form);


      if (post) {
        Handle_GetAllTask()
        navigate("/dashboard/tasks");
      } else {
        setError("Unable to create task. Please try again.");
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-100 placeholder:text-gray-400";

  const labelStyle =
    "mb-2 block text-sm font-medium text-gray-700";

  return (
    <div className="min-h-full bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">

        <button
          type="button"
          onClick={() => navigate("/dashboard/tasks")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-gray-900"
        >
          <ArrowLeft size={17} />
          Back to tasks
        </button>

        <div className="mb-7">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-gray-900 text-white">
            <ClipboardList size={21} />
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Create Task
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Add a new task and manage your work efficiently.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
        >
          <div className="space-y-6 p-5 sm:p-7">

            {/* Title */}
            <div>
              <label className={labelStyle}>
                Task Title <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter task title"
                required
                maxLength={100}
                className={inputStyle}
              />
            </div>

            {/* Description */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <AlignLeft size={15} />
                  Description
                </span>
              </label>

              <textarea
                name="description"
                rows={4}
                value={form.description}
                onChange={handleChange}
                placeholder="Enter task description..."
                maxLength={1000}
                className={`${inputStyle} resize-none`}
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {form.description.length}/1000
              </p>
            </div>

            {/* Priority and Status */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className={labelStyle}>
                  <span className="flex items-center gap-2">
                    <Flag size={15} />
                    Priority
                  </span>
                </label>

                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className={labelStyle}>
                  Task Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label className={labelStyle}>
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  Due Date
                </span>
              </label>

              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                min={new Date().toLocaleDateString("en-CA")}
                onChange={handleChange}
                className={`${inputStyle} sm:max-w-sm`}
              />
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-200 bg-gray-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">

            <button
              type="button"
              onClick={() => navigate("/dashboard/tasks")}
              disabled={loading}
              className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || !form.title.trim()}
              className="flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={17} />
                  Create Task
                </>
              )}
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-xs text-gray-400">
          All task details can be managed from your dashboard.
        </p>
      </div>
    </div>
  );
}