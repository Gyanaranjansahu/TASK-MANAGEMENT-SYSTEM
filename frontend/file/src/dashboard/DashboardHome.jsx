
import React, { useContext, useState } from "react";
import {
  CheckCircle,
  Clock,
  ListTodo,
  CalendarDays,
} from "lucide-react";
import { AuthContext } from "../context/authcontext.jsx";
import { useEffect } from "react";
import getTask from "../utility/costume.js";
export default function DashboardHome() {
  const { task, successtask } = useContext(AuthContext);
// console.log(successtask);

  const [tasks, setTasks] = useState(task || []);

  const totalTasks = tasks.length;
  const completedTasks = successtask?.length || 0;
  const pendingTasks = totalTasks - completedTasks;



    async function refreshTasks() {
    return await getTask();
  }
  useEffect(() => {
refreshTasks()
  }, [])
  useEffect(()=>{
    setTasks(task)
  },[task])

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ListTodo,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Pending",
      value: pendingTasks,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
  ];


  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Dashboard
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Overview of your tasks and progress.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map(({ title, value, icon: Icon, color, bg }) => (
          <div
            key={title}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                {title}
              </p>

              <div className={`${bg} ${color} p-2.5 rounded-lg`}>
                <Icon size={20} />
              </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-800 mt-5">
              {value}
            </h3>
          </div>
        ))}
      </div>

      {/* Recent Tasks */}
      <section className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800">
            Recent Tasks
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Your latest task activities.
          </p>
        </div>

        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div
              key={task._id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b last:border-0 border-gray-100 hover:bg-gray-50 transition"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800">
                  {task.title}
                </p>

                <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                  {task.description || "No description"}
                </p>

                <span className="flex items-center gap-1 text-xs text-gray-400 mt-2">
                  <CalendarDays size={13} />
                  {task.createdAt
                    ? new Date(task.createdAt).toLocaleDateString()
                    : "Date unavailable"}
                </span>
              </div>

              <span
                className={`text-xs font-medium w-fit px-3 py-1.5 rounded-full ${
                  task.status === "completed"
                    ? "bg-green-50 text-green-700"
                    : "bg-yellow-50 text-yellow-700"
                }`}
              >
                {task.status}
              </span>
            </div>
          ))
        ) : (
          <div className="py-14 text-center">
            <ListTodo size={35} className="mx-auto text-gray-300 mb-3" />
            <h3 className="text-sm font-semibold text-gray-700">
              No tasks available
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              Create your first task to see it here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
