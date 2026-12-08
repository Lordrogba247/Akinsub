import { Link } from "react-router-dom";
import logo from "../../assets/heroimg/logo2.png";
import "./Footer.css";

const explore = [
    { label: "Home", to: "/" },
    { label: "Projects", to: "/projects" },
    { label: "Services", to: "/services" },
    { label: "About us", to: "/about" },
];

const downloads = [
    "Work Manual",
    "Health and Safety",
    "Company Policy",
    "Quality assurance",
];

function Footer() {
    return (
        <footer className="akn-footer">
            <div className="akn-footer__cta">
                <h2 className="akn-footer__title">
                    Let’s bring your next
                    <br />
                    project to life.
                </h2>
                <Link to="/get-in-touch" className="akn-footer__btn">
                    Get in touch
                </Link>
            </div>

            <div className="akn-footer__grid">
                <div>
                    <img src={logo} alt="Akinsub Nigeria Limited" className="akn-footer__logo" />
                    <p className="akn-footer__tagline">
                        Practical engineering.
                        <br />
                        Quality you can rely on.
                    </p>
                </div>

                <div>
                    <h3 className="akn-footer__heading">Explore</h3>
                    <ul className="akn-footer__list">
                        {explore.map((item) => (
                            <li key={item.label}>
                                <Link to={item.to}>{item.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="akn-footer__heading">Downloads</h3>
                    <ul className="akn-footer__list">
                        {downloads.map((item) => (
                            <li key={item}>
                                <Link to="/downloads">{item}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="akn-footer__heading">Get in touch</h3>
                    <address className="akn-footer__contact">
                        <a href="mailto:akinsubnigeria@gmail.com">akinsubnigeria@gmail.com</a>
                        <p>
                            <a href="tel:+2348039103016">08039103016</a>,{" "}
                            <a href="tel:+2348066413338">08066413338</a>
                        </p>
                        <p className="akn-footer__address">
                            No 12 Akinlolu Street, Abiola Way, Ring-road, Ibadan, Oyo state, Nigeria
                        </p>
                    </address>
                </div>
            </div>

            <div className="akn-footer__bottom">
                <p>© Akinsub Nigeria Ltd. All rights reserved.</p>
                <div className="akn-footer__legal">
                    <Link to="/privacy-policy">Privacy policy</Link>
                    <Link to="/terms-of-use">Terms of use</Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;