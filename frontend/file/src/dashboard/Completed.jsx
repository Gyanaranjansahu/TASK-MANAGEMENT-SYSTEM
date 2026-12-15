
import React, { useContext, useState } from "react";
import { CheckCircle, CalendarDays } from "lucide-react";
import { AuthContext } from "../context/authcontext.jsx";
import { useEffect } from "react";
export default function Completed() {
  const { successtask,allsuccessTAsk,getTask } = useContext(AuthContext);
  const [completedTasks, setCompletedTasks] = useState(successtask);


useEffect(() => {
allsuccessTAsk()

  }, [])

  useEffect(()=>{
    setCompletedTasks(successtask||[])
  },[successtask])
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Completed Tasks
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Tasks you have successfully finished.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-green-50 border border-green-100 px-4 py-2.5 rounded-lg">
          <CheckCircle size={18} className="text-green-600" />
          <span className="text-sm font-medium text-green-700">
            {completedTasks.length} Completed
          </span>
        </div>
      </div>

      {/* Task List */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        {completedTasks.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {completedTasks.map((task) => (
              <div
                key={task._id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 hover:bg-gray-50 transition-colors"
              >
                {/* Task Details */}
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="mt-0.5 bg-green-50 p-2 rounded-lg">
                    <CheckCircle
                      size={19}
                      className="text-green-600"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {task.title}
                    </h3>

                    {task.description && (
                      <p className="text-sm text-gray-500 mt-1 break-words">
                        {task.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Status and Date */}
                <div className="flex items-center gap-4 pl-11 sm:pl-0">
                  {task.dueDate && (
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <CalendarDays size={14} />
                      {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  )}

                  <span className="text-xs font-medium text-green-700 bg-green-50 border border-green-100 px-3 py-1.5 rounded-full">
                    {task.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 px-4 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-gray-50 flex items-center justify-center mb-4">
              <CheckCircle size={27} className="text-gray-400" />
            </div>

            <h3 className="text-base font-semibold text-gray-700">
              No completed tasks
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Your finished tasks will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
