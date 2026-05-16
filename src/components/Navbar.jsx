import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="nav">
        <h1 className="logo">NeoRouter</h1>

        <div className="nav-links">
        <Link to="/" className="link">
        Home
        </Link>

        <Link to="/about" className="link">
        About
        </Link>

        <Link to="/contact" className="link">
        Contact
        </Link>
        </div>
        </nav>
    );
}

export default Navbar;
