import { useState} from "react";
import { Pencil, Trash2, Check, X } from "lucide-react"; 
import Loader from "../../components/Loader";

import { useDeleteTodoMutation, useGetTodosQuery, useUpdateTodoMutation } from "../../api/apiSlice";

const TodoList = () => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const {
    data: todos = [],
    isLoading,
    isSuccess,
    isError,
    error
  } = useGetTodosQuery()

  if (isLoading) {
    return <Loader />;
  }
  if (isError) {
    return (
      <p className="text-red-500">
        {error?.data?.message || "Failed to load todos"}
      </p>
    );
  }

  const handleEditClick = (todo) => {
    setEditingId(todo._id);
    setEditText(todo.text);
  };

  const handleUpdate = async (id) => {
    await updateTodo({id, text: editText});

    setEditingId(null)
    setEditText("")
  }

  const handleDelete = async (id) => {
    await deleteTodo({id});

  }

  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {isSuccess && todos.length ? (
        <div className="grid gap-5">
          {todos.map((todo) => (
            <div
              key={todo._id}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-500/20"
            >
              {/* Glow Effect */}
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-blue-500/20 blur-3xl"></div>
  
              {editingId === todo._id ? (
                // Edit Mode
                <div className="relative z-10 flex flex-col gap-4">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
                    autoFocus
                  />
  
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => handleUpdate(todo._id)}
                      className="flex items-center gap-2 rounded-xl bg-green-500 px-4 py-2 text-white transition hover:bg-green-600"
                    >
                      <Check size={18} />
                      Save
                    </button>
  
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 rounded-xl bg-slate-700 px-4 py-2 text-white transition hover:bg-slate-600"
                    >
                      <X size={18} />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // Normal Mode
                <div className="relative z-10 flex flex-col gap-5">
                  {/* Top Section */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {todo.text}
                      </h3>
  
                      <p className="mt-2 text-sm text-slate-400">
                        Deadline Countdown
                      </p>
                    </div>
  
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(todo)}
                        className="rounded-xl bg-blue-500/20 p-2 text-blue-400 transition hover:bg-blue-500 hover:text-white"
                      >
                        <Pencil size={18} />
                      </button>
  
                      <button
                        onClick={() => handleDelete(todo._id)}
                        className="rounded-xl bg-red-500/20 p-2 text-red-400 transition hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
  
                  {/* Countdown Cards */}
                  <div className="grid grid-cols-4 gap-3">
                    <div className="rounded-2xl bg-slate-800/80 p-3 text-center">
                      <p className="text-2xl font-bold text-blue-400">
                        {todo.timeLeft.days}
                      </p>
                      <span className="text-xs text-slate-400">Days</span>
                    </div>
  
                    <div className="rounded-2xl bg-slate-800/80 p-3 text-center">
                      <p className="text-2xl font-bold text-purple-400">
                        {todo.timeLeft.hours}
                      </p>
                      <span className="text-xs text-slate-400">Hours</span>
                    </div>
  
                    <div className="rounded-2xl bg-slate-800/80 p-3 text-center">
                      <p className="text-2xl font-bold text-pink-400">
                        {todo.timeLeft.minutes}
                      </p>
                      <span className="text-xs text-slate-400">Minutes</span>
                    </div>
  
                    <div className="rounded-2xl bg-slate-800/80 p-3 text-center">
                      <p className="text-2xl font-bold text-red-400">
                        {todo.timeLeft.seconds}
                      </p>
                      <span className="text-xs text-slate-400">Seconds</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-600 p-10 text-center">
          <p className="text-lg text-slate-400">No todos available</p>
        </div>
      )}
    </div>
  );
}

export default TodoList;