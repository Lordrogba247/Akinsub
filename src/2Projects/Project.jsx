import img1 from "../assets/projimg/1.png";
import img2 from "../assets/projimg/2.png";
import img3 from "../assets/projimg/3.png";
import img4 from "../assets/projimg/4.png";
import img5 from "../assets/projimg/5.png";
import img6 from "../assets/projimg/6.png";
import img7 from "../assets/projimg/7.png";
import img8 from "../assets/projimg/8.png";
import img9 from "../assets/projimg/9.png";
import img10 from "../assets/projimg/10.png";
import img11 from "../assets/projimg/11.png";
import img12 from "../assets/projimg/12.png";
import "./Project.css";

const images = [
    img1, img2, img3, img4, img5, img6,
    img7, img8, img9, img10, img11, img12,
];

function Project() {
    return (
        <main className="akn-project">
            <header className="akn-project__header">
                <h1 className="akn-project__title">Our work in pictures</h1>
            </header>

            <div className="akn-project__grid">
                {images.map((src, index) => (
                    <img
                        key={src}
                        src={src}
                        alt={`Akinsub project ${index + 1}`}
                        className="akn-project__img"
                        loading="lazy"
                    />
                ))}
            </div>
        </main>
    );
}

export default Project;