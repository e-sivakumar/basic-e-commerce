import React from "react";
import { useToast } from "../context/ToastContext";

export function Toast() {
  const { toasts, remove } = useToast();
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`
            max-w-sm w-full px-4 py-3 rounded-xl shadow-lg transform transition-all duration-300
            flex items-start justify-between gap-3
            ${t.type === "error" 
              ? "bg-red-600 text-white border-l-4 border-red-800" 
              : "bg-white text-gray-900 border-l-4 border-indigo-500"
            }
            hover:scale-105
          `}
          role="status"
        >
          <div className="flex-1 text-sm">{t.message}</div>
          <button
            onClick={() => remove(t.id)}
            className={`
              ml-2 flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full
              bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-black transition
            `}
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
