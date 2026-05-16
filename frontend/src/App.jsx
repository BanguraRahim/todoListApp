
import AddTodo from "./features/todos/AddTodo"
import TodoList from "./features/todos/TodoList"

function App() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-slate-950 p-6">
      <div className="w-full max-w-xl">
        <AddTodo />
      </div>

      <div className="w-full max-w-2xl mt-8">
        <TodoList />
      </div>
    </div>
  )
}

export default App

