import React, { useEffect, useState } from "react";
import axios from "axios";

const AllTask = () => {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users/employees", {
        headers: {
          authorization: localStorage.getItem("token"),
        },
      });

      setEmployees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="bg-[#1c1c1c] p-5 mt-7 rounded">
      <div className="bg-red-400 px-4 py-2 mb-2 flex justify-between rounded">
        <h2 className="text-lg font-medium w-1/5">Employee Name</h2>

        <h3 className="text-lg font-medium w-1/5">Active Task</h3>

        <h5 className="text-lg font-medium w-1/5">New Task</h5>

        <h5 className="text-lg font-medium w-1/5">Completed</h5>

        <h5 className="text-lg font-medium w-1/5">Failed</h5>
      </div>

      <div>
        {employees.map((elem, idx) => {
          return (
            <div
              key={idx}
              className="border-2 border-emerald-500 px-4 py-2 mb-2 flex justify-between rounded"
            >
              <h2 className="text-lg font-medium w-1/5">{elem.firstName}</h2>

              <h3 className="text-lg font-medium w-1/5">
                {elem.taskNumbers.active}
              </h3>

              <h5 className="text-lg font-medium w-1/5">
                {elem.taskNumbers.newTask}
              </h5>

              <h5 className="text-lg font-medium w-1/5">
                {elem.taskNumbers.completed}
              </h5>

              <h5 className="text-lg font-medium w-1/5">
                {elem.taskNumbers.failed}
              </h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;
