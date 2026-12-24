
const Card = ({index,task,deleteTask}) => {
  return (
    <div className="bg-white text-black p-3 rounded-3xl border-1 h-50 w-50">

        <div className="flex justify-between items-start w-full">

            <h2 
                className="text-2xl font-bold break-all">
                {task.heading}
            </h2>

            <button 
                className="bg-red-500 px-2 py-1 text-sm font-bold shrink-0 rounded-full"
                onClick={() => deleteTask(index)}>
                X
            </button>
        </div>

        <p className="text-lg font-base break-words">
            {task.description}
        </p>

    </div>
  )
}

export default Card