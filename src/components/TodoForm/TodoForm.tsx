import { useState } from "react";
import styles from "./TodoForm.module.scss";

type TodoFormProps = {
  onAddTodo: (title: string) => void;
};

function TodoForm({ onAddTodo }: TodoFormProps) {
  const [value, setValue] = useState<string>("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = value.trim();

    if (trimmed === "") return;
    else onAddTodo(trimmed);

    setValue("");
  }

  return (
    <form className={styles.todoForm} onSubmit={handleSubmit}>
      <div className={`${styles.todoField} ${styles.field}`}>
        <label className={styles.fieldLabel}></label>
        <input
          className={styles.fieldInput}
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="New task"
        ></input>
      </div>
      <button className={styles.todoFormBtn} type="submit">
        Add
      </button>
    </form>
  );
}

export default TodoForm;
