// src/components/organisms/TaskList.tsx
import React from "react";
import { Task } from "../../types";
import { TaskItem } from "./TaskItem";

type TaskListProps = {
  title: string;
  tasks: Task[];
  onToggleDone?: (id: number) => void;
  onDelete?: (id: number) => void;
  onRestore?: (id: number) => void;
  onPermanentDelete?: (id: number) => void;
  isDeleted?: boolean;
};

export const TaskList = ({
  title,
  tasks,
  onToggleDone,
  onDelete,
  onRestore,
  onPermanentDelete,
  isDeleted = false,
}: TaskListProps) => {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>

      {tasks.length === 0 ? (
        <p className="text-gray-500">タスクはありません</p>
      ) : (
        <ul className="list-none p-0">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleDone={onToggleDone}
              onDelete={onDelete}
              onRestore={onRestore}
              onPermanentDelete={onPermanentDelete}
              isDeleted={isDeleted}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
