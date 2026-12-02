/**
 * Goals:
 * 1. Run the App
 * 2. Make it work properly
 */

import { useEffect, useState } from "react";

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

type Tasks = {
  id: number;
  name: string;
  description: string;
  status: "TODO" | "DOING" | "DONE";
};

const fetchTasks = (): Promise<Tasks[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          name: "Task A",
          description: "do a",
          status: "TODO",
        },
        {
          id: 2,
          name: "Task B",
          description: "do b",
          status: "DOING",
        },
        {
          id: 3,
          name: "Task C",
          description: "do c",
          status: "TODO",
        },
      ]);
    }, 1000);
  });
};

export const App = () => {
  const [tasks, setTasks] = useState<Tasks[]>([]);

  useEffect(() => {
    async function loadTasks() {
      const response = await fetchTasks();
      console.log(response);
      setTasks(response);
    }
    loadTasks();
  }, []);

  function moveToDoing(id: number): void {
    setTasks((currentTasks) =>
      currentTasks?.map((task) =>
        task.id === id && task.status === "TODO"
          ? { ...task, status: "DOING" }
          : task,
      ),
    );
  }

  return (
    <>
      <div className="content">
        <div className="container">
          <div className="column">
            <p className="title">Todo</p>

            <ul>
              {tasks
                ?.filter((task) => task.status == "TODO")
                .map((task) => (
                  <li key={task.id} onClick={() => moveToDoing(task.id)}>
                    {task.name}
                  </li>
                ))}
            </ul>
          </div>
          <div className="column">
            <p className="title">Doing</p>

            <ul>
              {tasks
                ?.filter((task) => task.status == "DOING")
                .map((task) => (
                  <li key={task.id}>{task.name}</li>
                ))}
            </ul>
          </div>
          <div className="column">
            <p className="title">Done</p>
          </div>
        </div>
      </div>
    </>
  );
};
