// 1. Props: 'inputValue' (what's typed), 'setInputValue' (the setter),
// and 'onAddTask' (the brain that creates the object).
// 1. PROPS: Receives the text value and the add function from App.jsx
export default function TaskForm({ inputValue, setInputValue, onAddTask }) {
  return (
    // 2. FORM: Uses 'input-group' to join the input box and button together
    <form onSubmit={onAddTask} className="input-group mb-4 shadow-sm">
      <input
        type="text"
        // 3. BOOTSTRAP: 'form-control-lg' makes the input taller and more modern
        className="form-control form-control-lg border-0 px-4"
        placeholder="What needs to be done?"
        value={inputValue}
        // 4. BINDING: Updates the App's inputValue state on every keystroke
        onChange={(e) => setInputValue(e.target.value)}
      />

      {/* 5. BUTTON: 'btn-primary' uses that Indigo/Blue color from our theme */}
      <button className="btn btn-primary px-4 fw-bold" type="submit">
        <i className="bi bi-plus-lg me-2"></i>Add Task
      </button>
    </form>
  );
}
