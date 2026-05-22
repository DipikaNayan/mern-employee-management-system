import React from "react";
import Header from "../other/Header.jsx";
import CreateTask from "../other/CreateTask.jsx";
import AllTask from "../other/AllTask.jsx";
import AddEmployee from "../other/AddEmployee.jsx";

const AdminDashboard = (props) => {
  return (
    <div className="h-screen w-full p-10">
      <Header changeUser={props.changeUser} />
      <AddEmployee />
      <CreateTask />
      <AllTask />
    </div>
  );
};

export default AdminDashboard;
