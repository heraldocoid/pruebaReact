import "./navbar.scss";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/authContext";

const Navbar = () => {
  const { currentUser } = useContext(AuthContext);

  return (

    <nav className="navbar navbar-light bg-white shadow-sm px-4">
        <Link to="/" style={{ textDecoration: "none" }}>
          <span className="navbar-brand fw-bold">lamasocial</span>
        </Link>
        <div className="ms-auto d-flex align-items-center gap-3">
          <div className="d-flex align-items-center gap-2">
          <img src={currentUser.PROFILE_PIC} alt="avatar" className="rounded-circle" width="32" height="32" />
          <span className="text-muted">{currentUser.NAME}</span>
        </div>
        </div>
      </nav>
  );
};

export default Navbar;
