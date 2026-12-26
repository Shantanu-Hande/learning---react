import { useEffect, useState } from "react";
import Card from "./Card";

const ToDoList = () => {

    const [task,setTask] = useState(JSON.parse(localStorage.getItem("tasks")) || []);
    const [input,setInput] = useState({});
    const [editUID, setEditUID] = useState(null);
    const [editInput, setEditInput] =   useState({
                                            heading: "",
                                            description: ""
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(task));
    }, [task]);

    const addTask = () => {
        if(!(input.heading.trim() && input.description.trim())) return ;
        const newTask = {
            id: crypto.randomUUID(),
            heading: input.heading,
            description: input.description
        };
        setTask((prevTask) => [
            ...prevTask,newTask
        ])
        setInput({
            heading : "",
            description : "",
        });
    }

    const deleteTask = (id) => {
        setTask((prevTask) => 
            prevTask.filter((el) => el.id !== id)
        )
        console.log(task)
    }

    const editTask = (id) => {
        setEditUID(id)
        const selectedTask = task.find((el) => el.id === id)
        setEditInput({
            heading: selectedTask.heading,
            description: selectedTask.description
        });
    }

    const saveTask = () => {
        setTask((prevTask) => prevTask.map((el) => 
                editUID === el.id ?
                {
                    ...el,
                    heading: editInput.heading,
                    description: editInput.description
                } : 
                el
            )
        )
        setEditUID(null)
        setEditInput({
            heading: "",
            description: ""
        })
    }


  return (
    <div className="flex flex-col w-full gap-2 p-4 text-xl">
        <div className="flex flex-col p-2 items-center gap-5">
            <input 
                type="text" 
                placeholder="Enter Heading"
                className=" rounded-2xl outline-none border-1 px-4 py-2"
                value = {input.heading}
                onChange={(e) => setInput(prev => ({
                    ...prev,
                    heading : e.target.value
                }))}
            />

            <input 
                type="text" 
                placeholder="Enter Description"
                className=" rounded-2xl outline-none border-1 px-4 py-2"
                value = {input.description}
                onChange={(e) => setInput(prev => ({
                    ...prev,
                    description : e.target.value
                }))}
            />

            <button 
                className="px-6 py-2 bg-red-600 border-1 rounded-2xl"
                onClick={addTask}>
                Add
            </button>
        </div>

        <div className="  flex flex-wrap justify-center items-start gap-4 mt-6">
            {task.map((el,index) =>  
                <Card key={el.id} index={index} task={el} deleteTask={deleteTask} editTask={editTask} saveTask={saveTask} editUID={editUID} editInput={editInput} setEditInput={setEditInput}/>
            )}
        </div>
    </div>
  )
}

export default ToDoList