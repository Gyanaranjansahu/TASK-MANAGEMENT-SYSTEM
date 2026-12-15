
import React, { useContext, useEffect, useState } from "react";
import { Pencil, Trash2, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../context/authcontext";
import useLogic from "../utility/costume.js";





export default function AllTasks() {
    let {task,getTask,allsuccessTAsk}=useContext(AuthContext)
    let{Handle_DeleteTask,statusUpdate_Handler,Handle_GetAllTask}=useLogic()
  const [tasks, setTasks] = useState(task);



  async function refreshTasks() {
    return await getTask();
  }
useEffect(()=>{
refreshTasks()
 Handle_GetAllTask()
},[])

useEffect(()=>{
  setTasks(task||[])
},[task])






  const handleStatusChange = async(id, newStatus) => {
   console.log(id,newStatus);
   console.log(newStatus);
   let data=await statusUpdate_Handler(id,newStatus)
   await allsuccessTAsk()
setTasks((currentTasks) =>
  currentTasks.map((task) =>
    task._id === id ? { ...task, status: newStatus } : task
  )
);

};

  async function removTask(id){
    try {
      await Handle_DeleteTask(id);
      // Remove the task from the visible list only after the server confirms deletion.
     setTasks((currentTasks) => currentTasks.filter((task) => task._id !== id));
    } catch (error) {
      toast.error(
        error?.response?.data?.message || error.message || "Failed to delete task.",
        { position: "top-center" }
      );
    }
  }
  const statusStyle = {
    completed: "bg-green-50 text-green-700 border-green-200",
    pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
    "in-progress": "bg-blue-50 text-blue-700 border-blue-200",
  };

  const priorityStyle = {
    High: "text-red-600",
    Medium: "text-orange-600",
    Low: "text-green-600",
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">All Tasks</h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage your tasks, deadlines and progress.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          Total Tasks: <span className="font-semibold text-gray-900">{tasks.length}</span>
        </p>

        <div className="text-sm text-gray-500">
          Keep track of your daily work
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex-1 min-w-0 space-y-2">
                <h3 className="text-base font-semibold text-gray-900">
                  {task.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {task.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <span className={`text-xs font-medium ${priorityStyle[task.priority]}`}>
                    {task.priority} Priority
                  </span>

                  <span className="flex items-center gap-1.5 text-xs text-gray-500">
                    <CalendarDays size={14} />
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task._id, e.target.value)}
                  className={`text-xs font-medium px-3 py-2 rounded-lg border outline-none cursor-pointer ${statusStyle[task.status]}`}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                <button
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <Pencil size={15} />
                  <Link to= {`/dashboard/editTask/${task._id}`}  >Edit</Link>
                </button>

                <button onClick={()=>removTask(task._id)}
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 border border-red-100 rounded-lg hover:bg-red-50"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
