import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./UserDetail.css";
import demoUsers from "../data/demoUsers.json";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("users") || "[]");
    let found = stored.find((u) => String(u.id) === String(id));
    if (!found) {
      // fallback to demo users so detail page works even when localStorage is empty
      found = demoUsers.find((u) => String(u.id) === String(id));
    }
    setUser(found || null);
  }, [id]);

  if (!user) {
    return <div className="container-centered">User not found</div>;
  }

  return (
    <section className="detail">
      <div className="detail-inner">
        <div className="detail-body">
          <div className="detail-left">
          {user.image ? (
            <img className="detail-avatar" src={user.image} alt={user.name} />
          ) : (
            <div className="detail-avatar placeholder">
              <span className="plus">+</span>
              <p>No Image</p>
            </div>
          )}
        </div>

        <div className="detail-right">
          <h2 className="detail-name">{user.name}</h2>
          <p><strong>Name:</strong> {user.name}</p>
          {user.learn && <p><strong>Wants to learn:</strong> {user.learn}</p>}
          {user.skills && (
            <p><strong>Can teach:</strong> {Array.isArray(user.skills) ? user.skills.join(", ") : user.skills}</p>
          )}
          {user.about && (
            <div>
              <p><strong>About:</strong> {user.about}</p>
              
            </div>
          )}
          {user.email && <p><strong>Email:</strong> {user.email}</p>}
          {user.phone && <p><strong>Phone:</strong> {user.phone}</p>}
          {user.instagram && (
            <p>
              <strong>Instagram:</strong>{" "}
              <a href={`https://instagram.com/${user.instagram}`} target="_blank" rel="noreferrer">
                {user.instagram}
              </a>
            </p>
          )}
          {user.linkedin && (
            <p>
              <strong>LinkedIn:</strong>{" "}
              <a href={`https://linkedin.com/in/${user.linkedin}`} target="_blank" rel="noreferrer">
                {user.linkedin}
              </a>
            </p>
          )}

          <button className="btn btn-primary" onClick={() => navigate("/search")}>
            Back to Search
          </button>
        </div>
      </div>
      </div>
    </section>
  );
};

export default UserDetail;
