import { useState, useEffect } from "react";
import axios from "../api/axios";
import { Pencil, Trash2, Check, X } from "lucide-react"; 
import Loader from "./Loader";

const TodoList = () => {
  const [data, setData] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getTodo = async () => {
      try {
        const response = await axios.get("/todos");
        setData(response.data);
        setTimeout(() => {
          setIsLoading(false);
        }, 2000);
      } catch (err) {
        console.error(err);
        setIsLoading(false);
      }
    };
    getTodo();
  }, [data]); 

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`/todos/${id}`);
      const deletedTodo = response.data.deletedTodo; 
  
      setData(prev => prev.filter(todo => todo._id !== deletedTodo._id));
    } catch (err) {
      console.error(err);
    }
  };
  

  const handleEditClick = (todo) => {
    setEditingId(todo._id);
    setEditText(todo.text);
  };

  const handleSave = async (id) => {
    try {
      const response = await axios.patch(`/todos/${id}`, { text: editText });
      //setData(response.data);
      setEditingId(null);
      setEditText("");
    } catch (err) {
      console.error(err);
    }
  }

  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  }

   if (isLoading) {
    return <Loader />;
  }

return (
  <div className="w-full">
    {data.length ? (
      <div className="space-y-4">
        {data.map((todo) => (
          <div
            key={todo._id}
            className="flex w-full p-4 bg-blue-200 rounded-lg shadow hover:shadow-md transition"
          >
            {editingId === todo._id ? (
              // edit mode
              <div className="flex gap-2 w-full">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border rounded px-2 py-1 flex-1"
                  autoFocus
                />
                <button 
                  onClick={() => handleSave(todo._id)}
                  className="text-green-500 hover:text-green-700"
                >
                  <Check size={18}/>
                </button>
                <button
                  onClick={handleCancel}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={18}/>
                </button>
              </div>
            ) : (
              // normal mode
              <div className="flex flex-1 flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    {todo.text}
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(todo)}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(todo._id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-red-400 text-center">
                  {todo.timeLeft.days}d {todo.timeLeft.hours}h {todo.timeLeft.minutes}m {todo.timeLeft.seconds}s 
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    ) : (
      <p className="text-center text-gray-500">No todos to display</p>
    )}
  </div>
)
}

export default TodoList;