import React, { useEffect, useState } from "react";
import axios from "axios";

import Login from "./components/Auth/Login.jsx";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard.jsx";
import AdminDashboard from "./components/Dashboard/AdminDashboard.jsx";

const App = () => {
  const [user, setUser] = useState(null);

  const fetchEmployee = async (id) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/users/employee/${id}`,
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        },
      );

      setUser(res.data);
    } catch (error) {
      console.log(error);

      logout();
    }
  };

  const handleLogin = async (userData) => {
    try {
      localStorage.setItem("token", userData.token);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          _id: userData._id,
          firstName: userData.firstName,
          email: userData.email,
          role: userData.role,
        }),
      );

      if (userData.role === "admin") {
        setUser(userData);
      } else {
        await fetchEmployee(userData._id);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("loggedInUser");

    setUser(null);
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (storedUser) {
      if (storedUser.role === "admin") {
        setUser(storedUser);
      } else {
        fetchEmployee(storedUser._id);
      }
    }
  }, []);

  return (
    <>
      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : user.role === "admin" ? (
        <AdminDashboard changeUser={logout} data={user} />
      ) : (
        <EmployeeDashboard changeUser={logout} data={user} />
      )}
    </>
  );
};

export default App;
