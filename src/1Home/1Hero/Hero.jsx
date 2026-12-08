import { Link } from "react-router-dom";
import "./Hero.css";

const tags = ["Pipe fitting", "Fabrication", "Installation"];

function Hero() {
    return (
        <section className="akn-hero">
            <div className="akn-hero__inner">
                <h1 className="akn-hero__title">
                    Engineering solutions
                    <br />
                    Built around you
                </h1>

                <p className="akn-hero__text">
                    Your reliable partner for practical, high-quality industrial and
                    commercial engineering.
                </p>

                <div className="akn-hero__actions">
                    <Link to="/get-in-touch" className="akn-hero__btn akn-hero__btn--primary">
                        Get in touch
                    </Link>
                    <Link to="/projects" className="akn-hero__btn akn-hero__btn--outline">
                        Our Projects
                    </Link>
                </div>

                <ul className="akn-hero__tags">
                    {tags.map((tag, index) => (
                        <li key={tag}>
                            {index > 0 && <span className="akn-hero__dot">.</span>}
                            {tag}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Hero;