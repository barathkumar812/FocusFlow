
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

import "./App.css";

function App() {

    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: "Learn HTML",
            description: "Complete HTML basics",
            completed: true
        },
        {
            id: 2,
            title: "Learn CSS",
            description: "Practice CSS styling",
            completed: false
        },
        {
            id: 3,
            title: "Learn React",
            description: "Understand React components",
            completed: false
        }
    ]);

    function addTask(title, description) {

        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
            completed: false
        };

        setTasks([...tasks, newTask]);
    }

    function toggleTask(id) {

        setTasks(
            tasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    function deleteTask(id) {

        setTasks(
            tasks.filter((task) => task.id !== id)
        );
    }

    function clearTasks() {
        setTasks([]);
    }

    return (
        <div className="app">

            <Header title="FocusFlow" />

            <h2>My Tasks</h2>

            <Form onAddTask={addTask} />

            <div className="task-list">

                {tasks.map((task) => (

                    <Card
                        key={task.id}
                        task={task}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                    />

                ))}

            </div>

            <p className="task-count">
                Total Tasks: {tasks.length}
            </p>

            <Button onClick={clearTasks}>
                Clear All Tasks
            </Button>

            <Footer text="FocusFlow | Built with React" />

        </div>
    );
}

export default App;
