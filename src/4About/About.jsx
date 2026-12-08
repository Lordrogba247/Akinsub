import "./About.css";

import aboutTeam from "../assets/abimg/1.png";
import togetherLeft from "../assets/abimg/2.png";
import togetherRight from "../assets/abimg/3.png";

const goals = [
    {
        title: "Efficiency",
        text: "Practical solutions that respect your time and budget.",
    },
    {
        title: "Safety",
        text: "Strict standards and responsible work on every project.",
    },
    {
        title: "Customer satisfaction",
        text: "Close collaboration, from understanding your needs to delivery.",
    },
];

const clients = [
    { name: "OLAM GRAINS", place: "ILORIN, KWARA STATE, NIGERIA" },
    { name: "BB LOME SA", place: "TOGO" },
];

function About() {
    return (
        <div className="akn-about-page">
            {/* Hero */}
            <section className="akn-about-hero">
                <p className="akn-about-hero-label">ABOUT AKINSUB NIGERIA LTD.</p>
                <h1 className="akn-about-hero-title">
                    <span className="akn-about-hero-line">
                        <span>People.</span>
                        <span>Precision.</span>
                    </span>
                    <span className="akn-about-hero-line">Practical engineering.</span>
                </h1>
                <p className="akn-about-hero-text">
                    Your reliable partner for comprehensive engineering and technical
                    solutions.
                </p>
            </section>

            {/* Intro */}
            <section className="akn-about-intro">
                <img
                    className="akn-about-intro-img"
                    src={aboutTeam}
                    alt="Akinsub engineers inspecting equipment on site"
                />
                <div className="akn-about-intro-body">
                    <h2 className="akn-about-heading">About Akinsub Nigeria Ltd.</h2>
                    <p className="akn-about-text">
                        Welcome to Akinsub Nigeria Ltd., your reliable partner for
                        comprehensive engineering and technical solutions. We are a team of
                        experienced and dedicated professionals committed to delivering
                        practical, high-quality results across a wide range of industrial
                        and commercial projects.
                    </p>
                </div>
            </section>

            {/* Goals */}
            <section className="akn-about-goals">
                <h2 className="akn-about-heading">Your goals guide our work.</h2>
                <p className="akn-about-text akn-about-goals-text">
                    At Akinsub Nigeria Ltd., we focus on efficiency, safety, and total
                    customer satisfaction. Our team works closely with every client to
                    understand their goals, ensuring that each project is tailored to
                    their needs and completed on time and within budget.
                </p>
                <div className="akn-about-goals-grid">
                    {goals.map((g) => (
                        <div className="akn-about-goal" key={g.title}>
                            <h3 className="akn-about-goal-title">{g.title}</h3>
                            <p className="akn-about-goal-text">{g.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Stronger together */}
            <section className="akn-about-together">
                <h2 className="akn-about-heading">
                    Stronger together
                    <br />
                    Focused on quality
                </h2>
                <p className="akn-about-text akn-about-together-text">
                    With a strong emphasis on teamwork, modern tools, and strict safety
                    standards, we pride ourselves on consistently meeting and exceeding
                    expectations.
                </p>
                <div className="akn-about-together-grid">
                    <img
                        className="akn-about-together-img"
                        src={togetherLeft}
                        alt="Technician in a safety harness working at a plant"
                    />
                    <img
                        className="akn-about-together-img"
                        src={togetherRight}
                        alt="Akinsub technician working on industrial piping"
                    />
                </div>
            </section>

            {/* Trusted by */}
            <section className="akn-about-trusted">
                <p className="akn-about-trusted-label">Trusted by</p>
                <ul className="akn-about-trusted-list">
                    {clients.map((c) => (
                        <li className="akn-about-trusted-item" key={c.name}>
                            <span className="akn-about-trusted-name">{c.name}</span>
                            <span className="akn-about-trusted-dot" aria-hidden="true" />
                            <span className="akn-about-trusted-place">{c.place}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default About;