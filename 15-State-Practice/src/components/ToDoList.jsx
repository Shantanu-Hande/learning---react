import { useState } from "react";

const ToDoList = () => {

    const [task,setTask] = useState([]);
    const [input,setInput] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const [editInput, setEditInput] = useState("");

    const addTask = () => {
        if(!input.trim()) return;
        setTask((prevTask) => [
            ...prevTask, input
        ])
        setInput("");
    }

    const deleteTask = (index) => {
        setTask((prevTask) => 
            prevTask.filter((el, i) => index !== i)
        )
    }

    const editTask = (index) => {
        setEditIndex(index)
        setEditInput(task[index])
    }

    const saveTask = () => {
        setTask((prevTask) =>
            prevTask.map((el, i) =>
                i === editIndex ? editInput.trim() : el
            )
        );
        setEditIndex(null);
        setEditInput("");
    };

  return (
    <div className="flex flex-col gap-2 p-4 text-xl">
        <div className="flex items-center gap-4">
            <input 
                type="text" 
                placeholder="Enter Task"
                className=" rounded-2xl px-4 py-2"
                value = {input}
                onChange={(e) => setInput(e.target.value)}
            />

            <button 
                className="px-4 py-2 bg-red-600 border-1 rounded-2xl"
                onClick={addTask}>
                Add
            </button>
        </div>
        <div className="mt-6">
            <ol className="list-decimal list-inside flex flex-col items-start gap-4">
                {task.map((el,index) =>  
                    <li 
                        className="flex justify-between font-bold w-full"
                        key={index} >
                        {editIndex === index ? (
                            <input
                                type="text"
                                value={editInput}
                                onChange={(e) => setEditInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        saveTask();
                                    }
                                    if (e.key === "Escape") {
                                        setEditIndex(null);
                                        setEditInput("");
                                    }
                                }}
                            />
                            ) : (
                            <span>{el}</span>
                        )}

                       <div className="flex justify-center gap-2">
                            <button 
                                className="px-2 py-1 bg-red-600 border-1 text-sm rounded-2xl"
                                onClick={() => editTask(index)}
                                >
                                Edit
                            </button>

                            <button 
                                className="px-2 py-1 bg-red-600 border-1 text-sm rounded-2xl"
                                onClick={() => deleteTask(index)}
                                >
                                Delete
                            </button>
                       </div>
                    </li>
                )}
            </ol>
        </div>
    </div>
  )
}

export default ToDoList