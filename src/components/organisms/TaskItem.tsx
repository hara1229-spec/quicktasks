// src/components/organisms/TaskItem.tsx
import React from "react";
import { Task } from "../../types";
import { Button } from "../atoms/Button";

type TaskItemProps = {
  task: Task;
  onToggleDone?: (id: number) => void;
  onDelete?: (id: number) => void;
  onRestore?: (id: number) => void;
  onPermanentDelete?: (id: number) => void;
  isDeleted?: boolean;
};

export const TaskItem = ({
  task,
  onToggleDone,
  onDelete,
  onRestore,
  onPermanentDelete,
  isDeleted = false,
}: TaskItemProps) => {
  return (
    <li className="flex items-center justify-between p-3 border rounded mb-2 bg-white shadow-sm hover:shadow">
      <span
        className={task.done ? "line-through text-gray-400 flex-1" : "flex-1"}
      >
        {task.text}
      </span>
      <div className="flex gap-2">
        {!isDeleted && (
          <>
            <Button onClick={() => onToggleDone?.(task.id)} variant="secondary">
              {task.done ? "戻す" : "完了"}
            </Button>
            <Button
              onClick={() =>
                task.done ? onPermanentDelete?.(task.id) : onDelete?.(task.id)
              }
              variant="secondary"
            >
              {task.done ? "完全削除" : "削除"}
            </Button>
          </>
        )}
        {isDeleted && (
          <>
            <Button onClick={() => onRestore?.(task.id)} variant="secondary">
              復元
            </Button>
            <Button
              onClick={() => onPermanentDelete?.(task.id)}
              variant="secondary"
            >
              完全削除
            </Button>
          </>
        )}
      </div>
    </li>
  );
};
