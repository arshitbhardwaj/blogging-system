import { Link } from "react-router-dom";

function Navbar() {
  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged Out Successfully");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Blog App
        </Link>

        <div className="navbar-nav ms-auto">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/login">
            Login
          </Link>

          <Link className="nav-link" to="/register">
            Register
          </Link>

          <Link className="nav-link" to="/create-post">
            Create Post
          </Link>

          <button
            onClick={logoutHandler}
            className="btn btn-danger ms-3"
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;