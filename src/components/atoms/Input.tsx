// src/components/atoms/Input.tsx
import React from "react";

type InputProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

export const Input = ({ value, onChange, placeholder }: InputProps) => (
  <input
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
  />
);
