// src/pages/Home.tsx
import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { Task } from "../types";
import { TaskForm } from "../components/molecules/TaskForm";
import { TaskList } from "../components/organisms/TaskList";
import { MainTemplate } from "../components/templates/MainTemplate";

export const Home = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [deletedTasks, setDeletedTasks] = useLocalStorage<Task[]>(
    "deletedTasks",
    []
  );

  const addTask = (text: string) => {
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
  };

  const toggleDone = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id: number) => {
    const taskToDelete = tasks.find((t) => t.id === id);
    if (taskToDelete) {
      setDeletedTasks((prev) =>
        prev.some((t) => t.id === id) ? prev : [...prev, taskToDelete]
      );
    }
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const restoreTask = (id: number) => {
    const taskToRestore = deletedTasks.find((t) => t.id === id);
    if (taskToRestore) {
      setTasks((prev) =>
        prev.some((t) => t.id === id) ? prev : [...prev, taskToRestore]
      );
      setDeletedTasks((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const permanentDelete = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setDeletedTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => setTasks((prev) => prev.filter((t) => !t.done));
  const clearDeleted = () => setDeletedTasks([]);

  const activeTasks = tasks.filter((t) => !t.done);
  const completedTasks = tasks.filter((t) => t.done);

  return (
    
    <MainTemplate>
      <TaskForm onAdd={addTask} />
      <TaskList
        title="現在のタスク"
        tasks={activeTasks}
        onToggleDone={toggleDone}
        onDelete={deleteTask}
      />

      <TaskList
        title="完了したタスク"
        tasks={completedTasks}
        onToggleDone={toggleDone}
        onPermanentDelete={permanentDelete}
      />

      {completedTasks.length > 0 && (
        <button
          onClick={clearCompleted}
          className="px-4 py-2 rounded bg-red-400 text-white hover:bg-red-500 mb-4"
        >
          完了したタスクをすべて削除
        </button>
      )}

      <TaskList
        title="削除済みタスク"
        tasks={deletedTasks}
        onRestore={restoreTask}
        onPermanentDelete={permanentDelete}
        isDeleted={true}
      />

      {deletedTasks.length > 0 && (
  <button
    onClick={clearDeleted}
    className="px-4 py-2 rounded bg-red-400 text-white hover:bg-red-500"
  >
    削除済みタスクをすべて削除
  </button>
)}

    </MainTemplate>
  );
};
