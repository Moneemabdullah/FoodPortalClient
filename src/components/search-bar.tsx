"use client";

import { useState } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  onSearch?: (value: string) => void;
}

export function SearchBar({ value, onChange, placeholder = "Search...", onSearch }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(localValue);
  };

  return (
    <form onSubmit={handleSubmit} className="join w-full">
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder={placeholder}
          value={localValue}
          onChange={(e) => {
            setLocalValue(e.target.value);
            onChange?.(e.target.value);
          }}
          className="input input-bordered join-item w-full pl-12"
        />
      </div>
      <button type="submit" className="btn btn-primary join-item">
        Search
      </button>
    </form>
  );
}
