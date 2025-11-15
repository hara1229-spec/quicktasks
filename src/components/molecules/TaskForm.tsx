// src/components/molecules/TaskForm.tsx
import React, { useState } from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

type TaskFormProps = {
  onAdd: (text: string) => void;
};

export const TaskForm = ({ onAdd }: TaskFormProps) => {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    onAdd(input.trim());
    setInput("");
  };

  return (
    <div className="flex gap-2 mb-6">
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="タスクを入力"
      />
      <Button onClick={handleAdd} variant="primary">
        追加
      </Button>
    </div>
  );
};
