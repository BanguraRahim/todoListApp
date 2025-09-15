
import AddTodo from "./components/AddTodo"
import TodoList from "./components/TodoList"

function App() {
  return (
    <div className="flex flex-col justify-center items-center bg-white min-h-screen p-6">
      {/* Form centered */}
      <div className="w-full max-w-xl">
        <AddTodo />
      </div>

      {/* Todo list centered, wide & flexible */}
      <div className="w-full max-w-2xl mt-8">
        <TodoList />
      </div>
    </div>
  )
}

export default App

