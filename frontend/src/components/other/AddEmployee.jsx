import React, { useState } from "react";
import axios from "axios";

const AddEmployee = () => {
  const [firstName, setFirstName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          firstName,
          email,
          password,
          role: "employee",
        },
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        },
      );

      alert("Employee Added Successfully");

      setFirstName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-7">
      <h2 className="text-2xl font-semibold mb-5">Add Employee</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Employee Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="border border-gray-500 rounded px-3 py-2 bg-transparent"
          required
        />

        <input
          type="email"
          placeholder="Employee Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-500 rounded px-3 py-2 bg-transparent"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-500 rounded px-3 py-2 bg-transparent"
          required
        />

        <button className="bg-emerald-600 py-2 rounded">Add Employee</button>
      </form>
    </div>
  );
};

export default AddEmployee;
