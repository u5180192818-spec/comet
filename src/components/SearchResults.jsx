import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import UserCard from "./UserCard";
import "./SearchResults.css";
import demoUsers from "../data/demoUsers.json";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = location.state?.query || "all";

  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    // Always use demoUsers as the source of truth for displayed results.
    if (query === "all") {
      setFiltered(demoUsers);
      return;
    }
    const q = query.toLowerCase();
    const res = demoUsers.filter((u) => {
      const name = (u.name || "").toLowerCase();
      const learn = (u.learn || "").toLowerCase();
      const email = (u.email || "").toLowerCase();
      const phone = (u.phone || "").toLowerCase();
      const skillsArr = Array.isArray(u.skills)
        ? u.skills
        : String(u.skills || "").split(",");
      const skillsMatch = skillsArr.some((s) =>
        String(s).toLowerCase().includes(q)
      );
      return (
        skillsMatch ||
        name.includes(q) ||
        learn.includes(q) ||
        email.includes(q) ||
        phone.includes(q)
      );
    });
    setFiltered(res);
  }, [query]);

  return (
    <>
      {/* <section className="results"> */}
      <div className="container test2">
<div className="results-header">
          <button className="btn btn-ghost" onClick={() => navigate(-1)}>
            Back
          </button>
          <h1 className="results-title">
            Search Results {query !== "all" ? `for “${query}”` : ""}
          </h1>
        </div>

        {filtered.length > 0 ? (
          <div className="user-grid">
            {filtered.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        ) : (
          <p className="empty-state">
            No users found for “{query}”. Try adding your profile or search
            differently.
          </p>
        )}
      </div>
        
      {/* </section> */}
    </>
  );
};

export default SearchResults;
