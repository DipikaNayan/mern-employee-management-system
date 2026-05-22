import React from "react";
import axios from "axios";

const AcceptTask = ({ data, userId, taskIndex }) => {
  const updateStatus = async (status) => {
    try {
      // await axios.put("http://localhost:5000/api/tasks/update-status", {
      //   userId,
      //   taskIndex,
      //   status,
      // });

      await axios.put(
        "http://localhost:5000/api/tasks/update-status",
        {
          userId,
          taskIndex,
          status,
        },
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        },
      );

      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-yellow-400 rounded-xl">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 text-sm px-3 py-1 rounded">
          {data.category}
        </h3>

        <h4 className="text-sm">{data.taskDate}</h4>
      </div>

      <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>

      <p className="text-sm mt-2">{data.taskDescription}</p>

      <div className="flex justify-between mt-4 py-20">
        <button
          onClick={() => updateStatus("completed")}
          className="bg-green-500 px-2 py-1 text-sm"
        >
          Mark as Completed
        </button>

        <button
          onClick={() => updateStatus("failed")}
          className="bg-red-500 px-2 py-1 text-sm"
        >
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
