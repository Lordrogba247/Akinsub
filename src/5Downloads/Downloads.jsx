import { Link } from "react-router-dom";
import "./Downloads.css";

/*
  Paste each Cloudinary link into the matching `url` below.
  - url is empty ("")  -> button is disabled and shows "Awaiting approved document"
  - url has a link     -> button downloads/opens the PDF
*/
const documents = [
  {
    title: "Work Manual",
    text: "A guide to working methods, project procedures and day-to-day site practices.",
    url: "",
  },
  {
    title: "Health and safety",
    text: "Our approach to safe working, risk awareness and site responsibilities.",
    url: "",
  },
  {
    title: "Quality assurance",
    text: "A reference for quality processes, checks and project delivery standards.",
    url: "",
  },
  {
    title: "Company policy",
    text: "Company principles, responsibilities and working policies.",
    url: "",
  },
];

function Downloads() {
  return (
    <div className="akn-downloads-page">
      {/* Hero */}
      <section className="akn-downloads-hero">
        <h1 className="akn-downloads-hero-title">
          The standards
          <br />
          behind our work.
        </h1>
        <p className="akn-downloads-hero-text">
          Access our work manual, safety, quality assurance and company policy
          documentation.
        </p>
      </section>

      {/* Documents */}
      <section className="akn-downloads-docs">
        <h2 className="akn-downloads-heading">Company downloads</h2>
        <p className="akn-downloads-note">
          Document files and approved versions are awaiting upload. Contact us
          for a current copy.
        </p>

        <div className="akn-downloads-grid">
          {documents.map((doc) => {
            const ready = Boolean(doc.url);
            return (
              <article className="akn-downloads-card" key={doc.title}>
                <h3 className="akn-downloads-card-title">{doc.title}</h3>
                <p className="akn-downloads-card-text">{doc.text}</p>
                {!ready && (
                  <p className="akn-downloads-status">
                    Awaiting approved document
                  </p>
                )}
                {ready ? (
                  <a
                    className="akn-downloads-btn"
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    Download PDF <span aria-hidden="true">↓</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="akn-downloads-btn"
                    disabled
                    aria-disabled="true"
                  >
                    Download PDF <span aria-hidden="true">↓</span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="akn-downloads-cta">
        <h2 className="akn-downloads-heading">
          Need a document or more information?
        </h2>
        <p className="akn-downloads-cta-text">
          Get in touch for the latest documentation or to discuss a
          project-specific requirement.
        </p>
        <Link to="/get-in-touch" className="akn-downloads-btn">
          Get in touch
        </Link>
      </section>
    </div>
  );
}

export default Downloads;