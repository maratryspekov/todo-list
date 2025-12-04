import styles from "./TodoSummary.module.scss";

type TodoSummaryProps = {
  total: number;
  onDeleteAll: () => void;
};

function TodoSummary({ total, onDeleteAll }: TodoSummaryProps) {
  return (
    <div className={styles.todoInfo}>
      <div className={styles.todoTotal}>Total tasks: {total}</div>
      <button
        className={styles.todoDeleteAllBtn}
        type="button"
        aria-label="Delete All"
        onClick={onDeleteAll}
      >
        Delete All
      </button>
    </div>
  );
}

export default TodoSummary;
