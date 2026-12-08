import { Link } from "react-router-dom";
import img1 from "../assets/serimg/1.png";
import img2 from "../assets/serimg/2.png";
import img3 from "../assets/serimg/3.png";
import img4 from "../assets/serimg/4.png";
import img5 from "../assets/serimg/5.png";
import img6 from "../assets/serimg/6.png";
import "./Services.css";

const services = [
    {
        label: "Pipe fitting & welding",
        title: "Accurate connections\nReliable performance",
        text: "Pipe fitting and welding support for industrial and commercial systems, shaped around your project requirements. We bring careful planning and attention to detail to every connection.",
        points: [
            "Pipe routing and fit-up",
            "Welding and joint preparation",
            "On-site installation support",
        ],
        image: img1,
    },
    {
        label: "Metal fabrication",
        title: "Practical solutions, made to fit.",
        text: "Fabrication support for the metalwork your project needs. Our team works with you to understand the required dimensions, application and installation environment.",
        points: [
            "Project-specific metalwork",
            "Fabricated supports and assemblies",
            "Workshop and site coordination",
        ],
        image: img2,
    },
    {
        label: "Industrial installation",
        title: "From equipment to operation",
        text: "Coordinated installation services for industrial environments. We focus on safe working practices, efficient execution and close collaboration with your project team.",
        points: [
            "Equipment positioning and installation",
            "System integration support",
            "Installation planning and coordination",
        ],
        image: img3,
    },
    {
        label: "Fabrication & installation",
        title: "One coordinated approach",
        text: "Bring fabrication and installation together with a team that understands your goals. We help translate your requirements into practical, high-quality results on site.",
        points: [
            "Fabrication to project requirements",
            "Assembly and on-site fitting",
            "Coordinated project delivery",
        ],
        image: img4,
    },
    {
        label: "HVAC & duct work",
        title: "Better environments, thoughtfully delivered",
        text: "Fabrication and installation support for HVAC and duct work in commercial and industrial spaces, with careful consideration for your site and system requirements.",
        points: [
            "Duct fabrication and installation",
            "HVAC installation support",
            "Site measurement and coordination",
        ],
        image: img5,
    },
    {
        label: "Fire protection service",
        title: "Safety at the heart of your project",
        text: "Fire protection installation support tailored to your facility’s requirements. We work closely with your project team to understand the scope and the applicable safety needs.",
        points: [
            "Fire protection pipework support",
            "System installation coordination",
            "Safety-focused site execution",
        ],
        image: img6,
    },
];

function Services() {
    return (
        <div className="akn-svcpage">
            <header className="akn-svcpage__hero">
                <p className="akn-svcpage__eyebrow">
                    Industrial engineering services / Contractor
                </p>
                <h1 className="akn-svcpage__heading">
                    Technical expertise,
                    <br />
                    Practical solutions
                </h1>
                <p className="akn-svcpage__intro">
                    Engineering and technical services for your industrial and commercial
                    projects.
                </p>
            </header>

            {services.map((service) => (
                <section className="akn-svcpage__row" key={service.label}>
                    <img
                        src={service.image}
                        alt={service.label}
                        className="akn-svcpage__img"
                    />

                    <div>
                        <p className="akn-svcpage__label">{service.label}</p>
                        <h2 className="akn-svcpage__title">{service.title}</h2>
                        <p className="akn-svcpage__text">{service.text}</p>
                        <ul className="akn-svcpage__list">
                            {service.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                        <Link to="/get-in-touch" className="akn-svcpage__btn">
                            Get in touch
                        </Link>
                    </div>
                </section>
            ))}

            <section className="akn-svcpage__cta">
                <h2 className="akn-svcpage__title">Have a project in mind?</h2>
                <p className="akn-svcpage__text">
                    Tell us what you need, we’ll discuss the right approach for your
                    project.
                </p>
                <Link to="/get-in-touch" className="akn-svcpage__btn">
                    Get in touch
                </Link>
            </section>
        </div>
    );
}

export default Services;