import { useState } from "react";
import type { Todo } from "../../types/todo";
import styles from "./TodoItem.module.scss";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const [isDisappearing, setIsDisappearing] = useState(false);

  const itemClassName = [
    styles["todo__item"],
    styles["todo-item"],
    isDisappearing ? styles["todo-item--disappearing"] : "", // модификатор
  ]
    .filter(Boolean)
    .join(" ");

  function handleDeleteClick() {
    setIsDisappearing(true);

    setTimeout(() => {
      onDelete(todo.id);
    }, 300);
  }

  return (
    <li className={itemClassName}>
      <input
        className={styles["todo-item__checkbox"]}
        type="checkbox"
        id={todo.id}
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <label className={styles["todo-item__label"]} htmlFor={todo.id}>
        {todo.title}
      </label>
      <button
        className={styles["todo-item__delete-button"]}
        type="button"
        aria-label="Delete"
        onClick={handleDeleteClick}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 5L5 15M5 5L15 15"
            stroke="#757575"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </li>
  );
}

export default TodoItem;
