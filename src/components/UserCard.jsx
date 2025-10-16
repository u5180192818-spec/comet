import { Link } from "react-router-dom";
import "./UserCard.css";

const UserCard = ({ user }) => {
  return (
    <div className="user-card" role="article">
      <div className="user-avatar">
        {user.image ? (
          <img src={user.image} alt={user.name} />
        ) : (
          <div className="avatar-fallback" aria-label="No image">
            <span>{user.name?.[0]?.toUpperCase() || "U"}</span>
          </div>
        )}
      </div>
      <div className="user-info">
        <h3 className="user-name">{user.name}</h3>
        <p className="user-teach">
          Can teach: <span className="accent">{Array.isArray(user.skills) ? user.skills.join(", ") : user.skills}</span>
        </p>
        {user.learn ? (
          <p className="user-learn">
            Wants to learn: <span>{user.learn}</span>
          </p>
        ) : null}
      </div>
      <Link to={`/user/${user.id}`} className="btn btn-outline">View Details</Link>
    </div>
  );
};

export default UserCard;
