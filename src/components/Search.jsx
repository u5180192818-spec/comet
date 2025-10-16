import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import demoUsers from "../data/demoUsers.json";
import "./Search.css";

const Search = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    if (!storedUsers || storedUsers.length === 0) {
      localStorage.setItem("users", JSON.stringify(demoUsers));
    }
  }, []);

  const goSearch = (query) => {
    navigate("/search", { state: { query } });
  };

  const handleSearch = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      const query = search.trim();
      if (query) goSearch(query);
    }
  };

  const handleSeeAll = () => goSearch("all");

  return (
    <section className="home">
      <h1 className="question">What do you want to learn?</h1>

      <div className="search-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Search for skills you want to learn..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          aria-label="Search skills"
        />
        <button className="btn btn-primary" onClick={handleSearch}>Search</button>
      </div>

      <div className="search-actions">
        <button className="btn btn-white" onClick={handleSeeAll}>See All</button>
      </div>
    </section>
  );
};

export default Search;
