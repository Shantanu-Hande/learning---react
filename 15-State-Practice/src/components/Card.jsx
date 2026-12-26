
const Card = ({task,deleteTask,editTask,editUID, editInput, setEditInput,saveTask}) => {
  return (
    <div className="bg-white text-black p-3 rounded-3xl border-1 min-h-50 hit-fit w-50">

        <div className="flex justify-between items-start w-full">

            {editUID === task.id ? (
                <input
                    className="text-2xl font-bold w-full outline-none border-none break-all bg-transparent"
                    type="text"
                    value={editInput.heading}
                    onChange={(e) =>
                        setEditInput(prev => ({
                            ...prev,
                            heading: e.target.value
                        }))
                    }
                    onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        saveTask();
                    }
                }}
                />
            ) : (
                <h2
                    className="text-2xl font-bold break-all"
                    onClick={() => editTask(task.id)}
                >
                    {task.heading}
                </h2>
            )}

            <button 
                className="bg-red-500 px-2 py-1 text-sm font-bold shrink-0 rounded-full"
                onClick={() => deleteTask(task.id)}>
                X
            </button>
        </div>

        {(editUID === task.id) ? (
            <textarea
                rows={2}
                className="text-lg w-full resize-none outline-none overflow-hidden break-words"
                value={editInput.description}
                onChange={(e) =>
                    setEditInput(prev => ({
                        ...prev,
                        description: e.target.value
                    }))
                }
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        saveTask();
                    }
                }}
            />
        ) : (
            <p 
                className="text-lg font-base break-words"
                onClick={() => editTask(task.id)}
            >
                {task.description}
           </p>
        )}
        

    </div>
  )
}

export default Card