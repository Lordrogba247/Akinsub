import { Link } from "react-router-dom";
import "./Standard.css";

function Standard() {
    return (
        <section className="akn-standard">
            <h2 className="akn-standard__title">Our standards, documented</h2>

            <p className="akn-standard__text">
                Explore our work manual, health and safety, quality assurance and company
                policy documentation.
            </p>

            <Link to="/downloads" className="akn-standard__btn">
                View downloads
            </Link>
        </section>
    );
}

export default Standard;