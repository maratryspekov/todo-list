import styles from "./TodoSearch.module.scss";

type TodoSearchProps = {
  value: string;
  onSearchChange: (value: string) => void;
};

function TodoSearch({ value, onSearchChange }: TodoSearchProps) {
  return (
    <div>
      <form className={styles.todoForm}>
        <div className={`${styles.todoField} ${styles.field}`}>
          <label className={styles.fieldLabel} htmlFor="search-task"></label>
          <input
            className={styles.fieldInput}
            id="search-task"
            type="search"
            placeholder="Search task"
            value={value}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
      </form>
    </div>
  );
}

export default TodoSearch;
