import React, { useState } from 'react';
import './searchbar.styles.scss';

function SearchBar({ placeholder = "Search...", onSearch }) {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <form className='searchBar-form' onSubmit={handleSubmit} >
      <input
        type="text"
        className='searchBar-input'
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
      />
      <button type="submit" className='searchBar-button' >🔍</button>
    </form>
  );
}

export default SearchBar;
