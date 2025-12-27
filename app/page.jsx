"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import styles from "./page.module.css";
import TaskList from '@/components/task-list/TaskList';
const initialTasks = [
  {
    id: uuidv4(),
    name: "Выполнить ЛР-5",
    isComplete: false,
  },
  {
    id: uuidv4(),
    name: "Сдать ЛР-5",
    isComplete: false,
  },
];

import AddTaskForm from "./AddTaskForm";


export default function Home() {
  const [taskName, setTaskName] = useState("");
  const [tasks, setTasks] = useState(initialTasks);

  const handleAddTask = (name) => {
    setTasks((prev) => [
      ...prev,
      { id: uuidv4(),
         name,
          isComplete: false },
    ]);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Список задач</h1>

      <AddTaskForm onAddTask={handleAddTask} />

      <TaskList
        tasks={tasks}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </main>
  );
}
