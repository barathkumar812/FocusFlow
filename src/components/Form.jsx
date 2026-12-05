
import { useState } from "react";
import Button from "./Button";

function Form({ onAddTask }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (!title.trim()) {
            return;
        }

        onAddTask(title, description);

        setTitle("");
        setDescription("");
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="text"
                placeholder="Enter task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <Button type="submit">
                Add Task
            </Button>

        </form>
    );
}

export default Form;
