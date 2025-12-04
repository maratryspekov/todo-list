import type { Todo } from "./types/todo";
import { useState, useEffect } from "react";
import TodoList from "./components/TodoList/TodoList";
import TodoForm from "./components/TodoForm/TodoForm";
import TodoSearch from "./components/TodoSearch/TodoSearch";
import TodoSummary from "./components/TodoSummary/TodoSummary";
import styles from "./App.module.scss";

// Possible filter values for tasks
type Filter = "all" | "active" | "completed";

function App() {
  // Main list of all todos
  const [todos, setTodos] = useState<Todo[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const saved = localStorage.getItem("todos");
    if (!saved) return [];

    try {
      const parsed: Todo[] = JSON.parse(saved);
      return parsed;
    } catch (error) {
      console.error("Failed to parse todos from localStorage", error);
      return [];
    }
  });

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Current filter (which tasks to show: all / active / completed)
  const [filter] = useState<Filter>("all"); // пока не используем setFilter
  // Current search query text
  const [search, setSearch] = useState<string>("");

  // Add a new todo with given title
  function handleAddTodo(title: string) {
    const newTodo: Todo = {
      id: Date.now().toString(), // simple unique id based on timestamp
      title, // title from form input
      completed: false, // new tasks are not completed by default
      createdAt: Date.now(), // creation timestamp
    };

    // Add new todo at the end of the list (immutably)
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  // Toggle "completed" state for a todo by id
  function handleToggleTodo(id: string) {
    setTodos((prevTodos) =>
      prevTodos.map(
        (todo) =>
          todo.id === id
            ? { ...todo, completed: !todo.completed } // flip completed for matched todo
            : todo // keep other todos unchanged
      )
    );
  }

  // Update search query when user types in search input
  function handleSearchTodo(query: string) {
    setSearch(query);
  }

  // Delete all todos at once
  function handleDeleteAll() {
    setTodos([]);
  }

  // Delete a single todo by id
  function handleDeleteTodo(id: string) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  // First step: filter todos by status (all / active / completed)
  const filteredByStatus = todos.filter((todo) => {
    if (filter === "active") {
      // show only not completed
      return !todo.completed;
    }

    if (filter === "completed") {
      // show only completed
      return todo.completed;
    }

    // filter === "all" → show everything
    return true;
  });

  // Normalize search string: lowercased and trimmed
  const normalizedSearch = search.toLowerCase().trim();

  // Second step: filter todos by search query
  const visibleTodos = filteredByStatus.filter((todo) => {
    // If search field is empty → show all filteredByStatus
    if (!normalizedSearch) return true;

    // Check if todo title contains search query (case-insensitive)
    return todo.title.toLowerCase().includes(normalizedSearch);
  });

  // Total number of tasks (all, not filtered)
  const totalTasks = todos.length;

  return (
    <div className={styles.todo}>
      <h1 className={styles.todoTitle}>To Do List</h1>
      <TodoForm onAddTodo={handleAddTodo} />
      <TodoSearch value={search} onSearchChange={handleSearchTodo} />
      <TodoSummary total={totalTasks} onDeleteAll={handleDeleteAll} />
      <TodoList
        todos={visibleTodos}
        onToggleTodo={handleToggleTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </div>
  );
}

export default App;
