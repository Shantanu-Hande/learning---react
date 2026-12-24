import { useState } from "react";
import Card from "./Card";

const ToDoList = () => {

    const [task,setTask] = useState([]);
    const [input,setInput] = useState({});
    // const [editIndex, setEditIndex] = useState(null);
    // const [editInput, setEditInput] = useState("");

    const addTask = () => {
        if(!(input.heading.trim() && input.description.trim())) return ;
        setTask((prevTask) => [
            ...prevTask,input
        ])
        setInput({
            heading : "",
            description : "",
        });

    }

    const deleteTask = (index) => {
        setTask((prevTask) => 
            prevTask.filter((el, i) => index !== i)
        )
    }

    // const editTask = (index) => {
    //     setEditIndex(index)
    //     setEditInput(task[index])
    // }

    // const saveTask = () => {
    //     setTask((prevTask) =>
    //         prevTask.map((el, i) =>
    //             i === editIndex ? editInput.trim() : el
    //         )
    //     );
    //     setEditIndex(null);
    //     setEditInput("");
    // };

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

        <div className="  flex flex-wrap justify-center gap-4 mt-6">
            {task.map((el,index) =>  
                <Card key={index} index={index} task={el} deleteTask={deleteTask}/>
            )}
        </div>
    </div>
  )
}

export default ToDoList