import React from "react";

export default function FormInput({ label, name, value, onChange, required = false, placeholder = "" }) {
  return (
    <label className="block">
      <div className="text-sm font-medium mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </div>
      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
    </label>
  );
}
