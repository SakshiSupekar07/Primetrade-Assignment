import { useState } from "react";
import axios from "axios";
import "./index.css";

function App() {

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [token, setToken] = useState("");

  const [tasks, setTasks] = useState([]);

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
  });


  // REGISTER USER
  const registerUser = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/v1/auth/register",
        registerData
      );

      console.log(res.data);

      alert("User registered successfully");

    } catch (error) {

      console.log(error);

    alert(error.response.data.message);

    }
  };


  // LOGIN USER
  const loginUser = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/v1/auth/login",
        loginData
      );

      localStorage.setItem("token", res.data.token);

      setToken(res.data.token);

      alert("Login Successful");

    } catch (error) {

      console.log(error);

      alert("Login Failed");

    }
  };


  // CREATE TASK
  const createTask = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/v1/tasks",
        taskData,
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }
      );

      alert("Task Created");

      getTasks();

    } catch (error) {

      console.log(error);

      alert("Task Creation Failed");

    }
  };


  // GET TASKS
  const getTasks = async () => {

    try {

      const savedToken = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/v1/tasks",
        {
          headers: {
            authorization: savedToken,
          },
        }
      );

      console.log(res.data);

      setTasks(res.data);

    } catch (error) {

      console.log(error);

      alert("Failed to fetch tasks");

    }
  };


  // DELETE TASK
  const deleteTask = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/v1/tasks/${id}`,
        {
          headers: {
            authorization: localStorage.getItem("token"),
          },
        }
      );

      alert("Task Deleted");

      getTasks();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }
  };


  return (

    <div className="container">

      <h1>Task Manager</h1>


      {/* REGISTER */}

      <h2>Register</h2>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) =>
          setRegisterData({
            ...registerData,
            name: e.target.value,
          })
        }
      />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) =>
          setRegisterData({
            ...registerData,
            email: e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setRegisterData({
            ...registerData,
            password: e.target.value,
          })
        }
      />

      <button onClick={registerUser}>
        Register
      </button>


      <hr />


      {/* LOGIN */}

      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) =>
          setLoginData({
            ...loginData,
            email: e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setLoginData({
            ...loginData,
            password: e.target.value,
          })
        }
      />

      <button onClick={loginUser}>
        Login
      </button>


      <hr />


      {/* CREATE TASK */}

      <h2>Create Task</h2>

      <input
        type="text"
        placeholder="Title"
        onChange={(e) =>
          setTaskData({
            ...taskData,
            title: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Description"
        onChange={(e) =>
          setTaskData({
            ...taskData,
            description: e.target.value,
          })
        }
      />

      <button onClick={createTask}>
        Create Task
      </button>

      <button onClick={getTasks}>
        Get Tasks
      </button>


      <hr />


      {/* TASKS */}

      <h2>Tasks</h2>

      {
        tasks.map((task) => (

          <div
            key={task._id}
            className="task-card"
          >

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task._id)}
            >
              Delete
            </button>

          </div>

        ))
      }

    </div>
  );
}

export default App;