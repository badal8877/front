
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import searchData from "./FileSearchData";
import "./fileSearch.css";

function Search({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Close search with Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // Search titles, descriptions and keywords
  const results = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return [];

    return searchData.filter((item) => {
      const searchableText = `
        ${item.title}
        ${item.category}
        ${item.description}
        ${item.keywords}
      `.toLowerCase();

      return searchableText.includes(searchTerm);
    });
  }, [query]);

  const handleResultClick = (path) => {
    navigate(path);
    setQuery("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="search-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="search-container">

        {/* Search Header */}
        <div className="search-top">
          <span className="search-label">SEARCH LUXSPACE</span>

          <button
            type="button"
            className="search-close"
            onClick={onClose}
            aria-label="Close search"
          >
            ✕
          </button>
        </div>

        {/* Search Input */}
        <div className="search-input-wrapper">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="11"
              cy="11"
              r="6.5"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <line
              x1="16"
              y1="16"
              x2="21"
              y2="21"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>

          <input
            type="search"
            placeholder="What are you looking for?"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
            aria-label="Search LuxSpace"
          />

          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setQuery("")}
            >
              Clear
            </button>
          )}
        </div>

        {/* Search Results */}
        <div className="search-results">

          {!query.trim() && (
            <div className="search-suggestions">
              <p>POPULAR SEARCHES</p>

              <div className="suggestion-list">
                {["Projects", "Studio", "Awards", "Careers"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {query.trim() && results.length > 0 && (
            <>
              <p className="search-result-count">
                {results.length} RESULTS FOUND
              </p>

              {results.map((item) => (
                <button
                  type="button"
                  className="search-result-item"
                  key={item.path}
                  onClick={() => handleResultClick(item.path)}
                >
                  <div>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <span className="search-result-arrow">↗</span>
                </button>
              ))}
            </>
          )}

          {query.trim() && results.length === 0 && (
            <div className="search-no-results">
              <h3>No results found</h3>
              <p>
                We couldn't find anything matching "{query}".
                Try another keyword.
              </p>
            </div>
          )}

        </div>

        <div className="search-bottom">
          <span>EXPLORE LUXSPACE</span>
          <span>Press ESC to close</span>
        </div>

      </div>
    </div>
  );
}

export default Search;
