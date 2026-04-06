
import React from "react";

const SearchBar = ({ keyword, onChange }) => {
  return (
    <div style={{ marginBottom: "16px" }}>
      <input
        type="text"
        placeholder="Cari produk..."
        value={keyword}
        onChange={(e) => onChange(e.target.value)}
        style={{ padding: "8px", width: "100%" }}
      />
    </div>
  );
};

export default SearchBar;
