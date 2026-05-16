// import { useState, useRef } from "react";
// import { Plus, Calendar } from "lucide-react";
// import { useAddTodoMutation } from "../../api/apiSlice";

// const AddTodo = () => {
//   const [todo, setTodo] = useState("");
//   const [dueDate, setDueDate] = useState("");
//   const dateInputRef = useRef(null);
//   const [addTodo] = useAddTodoMutation();

//   const handleAdd = async (e) => {
//     e.preventDefault();
//     if (!todo && !dueDate) return
//     try {
//       addTodo({todo, dueDate});
//       setTodo("");
//       setDueDate("");
//     } catch (err) {
//       console.error("Error adding todo:", err);
//     }
//   };

//   const handleOpenDatePicker = () => {
//     if (dateInputRef.current) {
//       dateInputRef.current.showPicker?.(); // Modern browsers
//       dateInputRef.current.click(); // Fallback for others
//     }
//   };

//   return (
//     <>
//     <form
//       onSubmit={handleAdd}
//       className="flex items-center justify-center gap-2 mx-[10px] "
//     >
//       <input
//         type="text"
//         placeholder="What do you need to do?"
//         value={todo}
//         onChange={(e) => setTodo(e.target.value)}
//         className="flex-1 rounded-xl border border-blue-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//       />

//       {/* Hidden Date Input */}
//       <input
//         type="date"
//         ref={dateInputRef}
//         value={dueDate}
//         onChange={(e) => setDueDate(e.target.value)}
//         className="hidden"
//       />

//       {/* Button to Trigger Date Picker */}
//       <button
//         type="button"
//         onClick={handleOpenDatePicker}
//         className="bg-blue-100 text-gray-700 p-2 rounded-xl hover:bg-blue-200 transition"
//       >
//         <Calendar size={20} />
//       </button>

//       {/* Submit Button */}
//       <button
//         type="submit"
//         className="bg-blue-500 text-white p-2 rounded-xl hover:bg-blue-600 transition"
//       >
//         <Plus size={20} />
//       </button>
//     </form>
//     </>
//   );
// };

// export default AddTodo;

import { useState, useRef } from "react";
import { Plus, Calendar } from "lucide-react";
import { useAddTodoMutation } from "../../api/apiSlice";

const AddTodo = () => {
  const [todo, setTodo] = useState("");
  const [dueDate, setDueDate] = useState("");
  const dateInputRef = useRef(null);

  const [addTodo, { isLoading }] = useAddTodoMutation();

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!todo.trim()) return;

    try {
      await addTodo({
        text: todo,
        dueDate,
      }).unwrap(); 

      setTodo("");
      setDueDate("");
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  const handleOpenDatePicker = () => {
    if (dateInputRef.current) {
      dateInputRef.current.showPicker?.();
      dateInputRef.current.click();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      <form
        onSubmit={handleAdd}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 shadow-2xl"
      >
        {/* Glow Effect */}
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl"></div>
  
        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center">
          {/* Todo Input */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="What to accomplish?"
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-800/80 px-5 py-4 text-white placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
            />
          </div>
  
          {/* Hidden Date Input */}
          <input
            type="date"
            ref={dateInputRef}
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="hidden"
          />
  
          {/* Date Picker Button */}
          <button
            type="button"
            onClick={handleOpenDatePicker}
            className="group flex items-center justify-center gap-2 rounded-2xl bg-slate-800 px-5 py-4 text-slate-300 transition-all duration-300 hover:bg-blue-500 hover:text-white"
          >
            <Calendar
              size={20}
              className="transition-transform duration-300 group-hover:scale-110"
            />
  
            <span className="hidden sm:block">
              {dueDate ? dueDate : "Pick Date"}
            </span>
          </button>
  
          {/* Add Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="group flex items-center justify-center gap-2 rounded-2xl bg-blue-500 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105 hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Plus
              size={20}
              className={`transition-transform duration-300 ${
                isLoading ? "rotate-180" : "group-hover:rotate-90"
              }`}
            />
  
            <span>{isLoading ? "Adding..." : "Add Todo"}</span>
          </button>
        </div>
  
        {/* Bottom Accent Line */}
        <div className="relative z-10 mt-4 h-[2px] w-full overflow-hidden rounded-full bg-slate-700">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        </div>
      </form>
    </div>
  );
};

export default AddTodo;