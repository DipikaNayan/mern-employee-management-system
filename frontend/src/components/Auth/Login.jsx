import React, { useState } from "react";
import axios from "axios";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const submitHandler = async (e) => {
  //   e.preventDefault();

  //   try {
  //     const res = await axios.post("http://localhost:5000/api/auth/login", {
  //       email,
  //       password,
  //     });

  //     const data = res.data;

  //     localStorage.setItem("token", data.token);

  //     localStorage.setItem("loggedInUser", JSON.stringify(data.user));

  //     handleLogin(data.user);

  //     setEmail("");
  //     setPassword("");
  //   } catch (error) {
  //     alert(error.response?.data?.message || "Login Failed");
  //   }
  // };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", res.data);

      await handleLogin(res.data);

      setEmail("");
      setPassword("");
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message);
    }
  };
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 rounded-2xl border-emerald-600 p-20">
        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center justify-center"
        >
          <input
            required
            className="text-black outline-none border-2 border-emerald-600 py-4 px-4 rounded-full"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            required
            className="text-black outline-none border-2 border-emerald-600 py-4 px-4 rounded-full mt-2"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="bg-emerald-600 text-white py-4 px-4 rounded-4xl mt-4">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
