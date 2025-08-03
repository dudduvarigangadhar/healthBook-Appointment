import React from "react";

export default function SearchBar({ value, onChange, placeholder = "Search doctors..." }) {
  return (
    <div className="search-wrapper">
      <input
        aria-label="search doctors"
        className="search-input"
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
