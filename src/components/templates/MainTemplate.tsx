// src/components/templates/MainTemplate.tsx
import React from "react";

type MainTemplateProps = {
  children: React.ReactNode;
  title?: string;
};

export const MainTemplate = ({ children, title = "QuickTasks" }: MainTemplateProps) => {
  return (
    <main className="max-w-xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">{title}</h1>
      {children}
    </main>
  );
};
