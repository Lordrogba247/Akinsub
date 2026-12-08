import "./Approach.css";

const points = [
    {
        title: "Safety first",
        text: "Strict safety standards guide how we work.",
    },
    {
        title: "Quality in every detail",
        text: "Modern tools and teamwork support high-quality results.",
    },
    {
        title: "Built around your goals",
        text: "We work closely with you to understand your needs, timeline and budget.",
    },
];

function Approach() {
    return (
        <section className="akn-approach">
            <p className="akn-approach__label">Our approach</p>
            <h2 className="akn-approach__title">
                Good work starts with
                <br />
                the right priorities
            </h2>

            <div className="akn-approach__grid">
                {points.map((item) => (
                    <div className="akn-approach__item" key={item.title}>
                        <h3 className="akn-approach__name">{item.title}</h3>
                        <p className="akn-approach__text">{item.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Approach;