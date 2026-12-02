/**
 * Goals:
 * 1. Run the App
 * 2. Make it work properly
 */

/**
 * Kanban Board app.
 *
 * Features:
 *  – The board should have 3 columns: "Todo", "Doing", "Done".
 *  – The "Todo" column should have 3 tasks.
 *  – Clicking on any task should move it to the next column.
 *  – Tasks in the "Done" column are not clickable.
 *  - Bonus: you can add a new task directly from the Todo column
 */

interface Window {
  App: App;
}

// Utility function to get an HTML element by ID.
const getHtmlElement = (id: string) => document.getElementById(id);

// Utility function to add a task button to the specified column.
const addTaskToColumn = (column: HTMLElement, taskButton: HTMLButtonElement) => column.appendChild(taskButton);

// Utility function to create a task button element.
const createTaskButton = (task: any) => {
  const taskButton = document.createElement("button");
  taskButton.className = "task";
  taskButton.textContent = task.title;
  return taskButton;
}


/**
 * Simulates fetching tasks from a server.
 */
const fetchTasks = (): Promise<any[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        /**
         * Must return an array of tasks
         */
      ]);
    }, 1000);
  });
};

class App {
  tasks: any[] = [];

  /**
   * Fetches tasks from the server and initializes the Kanban board.
   * This method is called when the window loads.
   */
  async getTasks() {

  }

  /**
   * Moves a task to the next column based on its current status.
   */
  moveTask(id: number) {

    this.renderBoard();
  }

  /**
   * Renders the Kanban board with tasks in their respective columns.
   * This method clears existing tasks and re-renders them based on their status.
   */
  renderBoard() {
    const todoColumn = getHtmlElement("todo");
    const doingColumn = getHtmlElement("doing");
    const doneColumn = getHtmlElement("done");

    if (!todoColumn || !doingColumn || !doneColumn) return;

    // Clear existing tasks (keep the title elements)
    [todoColumn, doingColumn, doneColumn].forEach(column => {
      const tasks = column.querySelectorAll(".task");
      tasks.forEach(task => task.remove());
    });

    // Render tasks in their respective columns
    
  }
}

window.App = new App();

/*
  * Initialize the app when the window loads
  * This ensures that the tasks are loaded
  */
if (window.addEventListener) {
  window.addEventListener("load", async () => {
    await window.App.getTasks();
  });
} else {
  window.onload = async () => {
    await window.App.getTasks();
  };
}
