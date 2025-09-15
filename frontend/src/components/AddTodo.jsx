import { useState, useRef } from "react";
import { Plus, Calendar } from "lucide-react";
import axios from "../api/axios";

const AddTodo = () => {
  const [todo, setTodo] = useState("");
  const [dueDate, setDueDate] = useState("");
  const dateInputRef = useRef(null);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!todo && !dueDate) return
    try {
      const response = await axios.post("/todos", { text: todo, dueDate });
      // const { newTodo, timeLeft} = response.data;
      // setTodos(prev => [...prev, {...newTodo, timeLeft } ]);
      setTodo("")
      setDueDate("");
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  const handleOpenDatePicker = () => {
    if (dateInputRef.current) {
      dateInputRef.current.showPicker?.(); // Modern browsers
      dateInputRef.current.click(); // Fallback for others
    }
  };

  return (
    <>
    <form
      onSubmit={handleAdd}
      className="flex items-center justify-center gap-2 mx-[10px] "
    >
      <input
        type="text"
        placeholder="What do you need to do?"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        className="flex-1 rounded-xl border border-blue-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Hidden Date Input */}
      <input
        type="date"
        ref={dateInputRef}
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="hidden"
      />

      {/* Button to Trigger Date Picker */}
      <button
        type="button"
        onClick={handleOpenDatePicker}
        className="bg-blue-100 text-gray-700 p-2 rounded-xl hover:bg-blue-200 transition"
      >
        <Calendar size={20} />
      </button>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded-xl hover:bg-blue-600 transition"
      >
        <Plus size={20} />
      </button>
    </form>
    </>
  );
};

export default AddTodo;
