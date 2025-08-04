import React from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const SearchBar: React.FC<Props> = ({ value, onChange }) => {
  return (
    <input
      type="search"
      placeholder="Search by title, description, etc"
      value={value}
      onChange={e => onChange(e.target.value)}
      className="search-bar"
    />
  );
};

export default SearchBar;
