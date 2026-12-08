import { Link } from "react-router-dom";
import "./Trusted.css";

import client1 from "../../assets/heroimg/cl1.png";
import client2 from "../../assets/heroimg/cl2.png";
import aboutImg from "../../assets/abimg/1.png";

const clients = [
    { name: "Olam Agri", logo: client1 },
    { name: "Client", logo: client2 },
];

function Trusted() {
    return (
        <>
            {/* Trusted by strip */}
            <section className="akn-trusted">
                <p className="akn-trusted__label">Trusted by</p>
                <ul className="akn-trusted__logos">
                    {clients.map((client) => (
                        <li key={client.name} className="akn-trusted__logo">
                            <img src={client.logo} alt={client.name} />
                        </li>
                    ))}
                </ul>
            </section>

            {/* About */}
            <section className="akn-about">
                <div className="akn-about__image">
                    <img src={aboutImg} alt="Akinsub engineers at work" />
                </div>

                <div className="akn-about__content">
                    <p className="akn-about__label">About Akinsub</p>
                    <h2 className="akn-about__title">
                        A reliable partner
                        <br />
                        From plan to delivery
                    </h2>
                    <p className="akn-about__text">
                        We are a team of experienced and dedicated professionals committed
                        to delivering practical, high-quality results across a wide range of
                        industrial and commercial projects.
                    </p>
                    <Link to="/about" className="akn-about__btn">
                        Learn more
                    </Link>
                </div>
            </section>
        </>
    );
}

export default Trusted;