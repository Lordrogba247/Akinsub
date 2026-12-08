import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/heroimg/logo1.png";

const links = [
    { label: "Home", to: "/" },
    { label: "Projects", to: "/projects" },
    { label: "Services", to: "/services" },
    { label: "About us", to: "/about" },
    { label: "Downloads", to: "/downloads" },
];

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="akn-navbar">
            <div className="akn-navbar__inner">
                <Link to="/" className="akn-navbar__logo" onClick={() => setOpen(false)}>
                    <img src={logo} alt="Akinsub Nigeria Limited" />
                </Link>

                <div className="akn-navbar__menu-button">
                    <span className="akn-navbar__menu-label">Menu</span>
                    <button
                        className={`akn-navbar__toggle ${open ? "is-open" : ""}`}
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                        aria-expanded={open}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>

                <nav className={`akn-navbar__menu ${open ? "is-open" : ""}`}>
                    <ul className="akn-navbar__links">
                        {links.map((item) => (
                            <li key={item.label}>
                                <NavLink
                                    to={item.to}
                                    end={item.to === "/"}
                                    className={({ isActive }) =>
                                        `akn-navbar__link ${isActive ? "is-active" : ""}`
                                    }
                                    onClick={() => setOpen(false)}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <Link
                        to="/get-in-touch"
                        className="akn-navbar__cta"
                        onClick={() => setOpen(false)}
                    >
                        Get in touch
                    </Link>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;