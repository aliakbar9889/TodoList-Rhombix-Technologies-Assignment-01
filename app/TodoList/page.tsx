"use client"
import { useState } from 'react';
import jsPDF from 'jspdf';

interface Todo {
  id: number;
  task: string;
}

function TodoApp() {
  const [task, setTask] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask: Todo = { id: Date.now(), task };
    setTodos([...todos, newTask]);
    setTask("");
    setShowSaveButton(true);
  };

  const deleteTask = (id: number) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);

    if (updatedTodos.length === 0) {
      setShowSaveButton(false);
    }
  };

  const saveAsPDF = () => {
    const doc = new jsPDF();
    let todoList = todos.map(todo => todo.task).join("\n");
    doc.text(todoList, 10, 10);
    doc.save('todo-list.pdf');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6">
        
        <h1 className="text-2xl font-bold text-white text-center mb-6">
          📝 TodoList.
        </h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task..."
            className="flex-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="bg-black hover:bg-white hover:text-black hover:cursor-pointer text-white px-4 py-2 rounded-lg transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-white/20 px-4 py-2 rounded-lg text-white"
            >
              <span className="truncate">{todo.task}</span>
              <button
                onClick={() => deleteTask(todo.id)}
                className="text-red-400 hover:text-red-600 transition"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {/* Save Button */}
        {showSaveButton && (
          <div className="mt-6 text-center">
            <button
              onClick={saveAsPDF}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 hover:cursor-pointer rounded-lg transition"
            >
              Save as PDF
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

export default TodoApp;