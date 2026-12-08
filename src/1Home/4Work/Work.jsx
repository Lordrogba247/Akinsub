import { Link } from "react-router-dom";
import "./Work.css";

import work1 from "../../assets/heroimg/8.png";
import work2 from "../../assets/heroimg/9.png";

const works = [
    { image: work1, alt: "Akinsub engineer welding on site" },
    { image: work2, alt: "Stainless steel pipework installation" },
];

function Work() {
    return (
        <section className="akn-work">
            <p className="akn-work__label">Our work</p>
            <h2 className="akn-work__title">See our work in action</h2>

            <div className="akn-work__grid">
                {works.map((item) => (
                    <div className="akn-work__image" key={item.alt}>
                        <img src={item.image} alt={item.alt} />
                    </div>
                ))}
            </div>

            <Link to="/projects" className="akn-work__btn">
                View projects
            </Link>
        </section>
    );
}

export default Work;