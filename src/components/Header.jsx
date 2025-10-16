import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <header className="app-header">
      <Link to="/" className="logo">Comet</Link>
      <div className="header-actions">
        <Link to="/add">
          <button className="btn btn-ghost">Contribute Knowledge</button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
