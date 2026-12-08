import { Link } from "react-router-dom";
import "./Service.css";

import service1 from "../../assets/heroimg/2.png";
import service2 from "../../assets/heroimg/3.png";
import service3 from "../../assets/heroimg/4.png";
import service4 from "../../assets/heroimg/5.png";
import service5 from "../../assets/heroimg/6.png";
import service6 from "../../assets/heroimg/7.png";

const services = [
    { title: "Pipe fitting & welding", image: service1 },
    { title: "Metal fabrication", image: service2 },
    { title: "Industrial installation", image: service3 },
    { title: "Fabrication & installation", image: service4 },
    { title: "HVAC & duct work", image: service5 },
    { title: "Fire protection", image: service6 },
];

function Service() {
    return (
        <section className="akn-service">
            <p className="akn-service__label">Our services</p>
            <h2 className="akn-service__title">
                Expertise that keeps
                <br />
                industry moving
            </h2>

            <div className="akn-service__grid">
                {services.map((item) => (
                    <Link to="/services" className="akn-service__card" key={item.title}>
                        <div className="akn-service__image">
                            <img src={item.image} alt={item.title} />
                        </div>
                        <h3 className="akn-service__name">{item.title}</h3>
                        <span className="akn-service__link">
                            Explore service
                            <svg
                                width="11"
                                height="11"
                                viewBox="0 0 12 12"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.2"
                                aria-hidden="true"
                            >
                                <path d="M3 9L9 3M4 3h5v5" />
                            </svg>
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default Service;