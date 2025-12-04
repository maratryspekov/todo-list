import type { Todo } from "../../types/todo";
import TodoItem from "../TodoItem/TodoItem";
import styles from "./TodoList.module.scss";

type TodoListProps = {
  todos: Todo[];
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
};

function TodoList({ todos, onToggleTodo, onDeleteTodo }: TodoListProps) {
  const renderedTodos = todos.map(function getTodoItem(todo) {
    return (
      <TodoItem
        key={todo.id}
        todo={todo}
        onToggle={onToggleTodo}
        onDelete={onDeleteTodo}
      />
    );
  });

  return <ul className={styles.todoList}>{renderedTodos}</ul>;
}

export default TodoList;
