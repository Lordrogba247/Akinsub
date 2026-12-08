import { useState } from "react";
import { Link } from "react-router-dom";
import "./GetInTouch.css";

/* Replace with your real Web3Forms access key when you have it. */
const ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

/* Edit this list to match the service names on your Services page. */
const services = [
    "Mechanical engineering",
    "Fabrication and installation",
    "Maintenance and repairs",
    "Industrial projects",
    "Technical consultation",
    "Other",
];

const steps = [
    "Share your requirements",
    "Discuss the scope",
    "Plan the next steps",
];

function GetInTouch() {
    const [status, setStatus] = useState({ type: "idle", message: "" });

    async function handleSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);

        // Honeypot: real visitors never fill this in
        if (data.get("botcheck")) return;

        setStatus({ type: "sending", message: "Sending your message…" });

        const payload = {
            access_key: ACCESS_KEY,
            subject: "New enquiry from the Akinsub website",
            from_name: "Akinsub Website",
            name: data.get("name"),
            email: data.get("email"),
            phone: data.get("phone"),
            company: data.get("company"),
            service: data.get("service"),
            message: data.get("message"),
        };

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(payload),
            });
            const result = await res.json();

            if (result.success) {
                form.reset();
                setStatus({
                    type: "success",
                    message: "Thank you. Your message has been sent. We will reply soon.",
                });
            } else {
                setStatus({
                    type: "error",
                    message:
                        result.message ||
                        "Your message could not be sent. Please try again or email us directly.",
                });
            }
        } catch {
            setStatus({
                type: "error",
                message:
                    "Network problem. Please check your connection and try again, or email us directly.",
            });
        }
    }

    const sending = status.type === "sending";

    return (
        <div className="akn-contact-page">
            {/* Hero */}
            <section className="akn-contact-hero">
                <h1 className="akn-contact-hero-title">
                    Let’s talk about
                    <br />
                    your next project
                </h1>
                <p className="akn-contact-hero-text">
                    Tell us what you’re planning, our team is ready to help.
                </p>
            </section>

            {/* Details + form */}
            <section className="akn-contact-main">
                <div className="akn-contact-info">
                    <h2 className="akn-contact-heading">Get in touch</h2>

                    <p className="akn-contact-label">EMAIL</p>
                    <a
                        className="akn-contact-value"
                        href="mailto:akinsubnigeria@gmail.com"
                    >
                        akinsubnigeria@gmail.com
                    </a>

                    <p className="akn-contact-label">CALL US</p>
                    <p className="akn-contact-value">
                        <a href="tel:+2348039103016">08039103016</a>
                        <br />
                        <a href="tel:+2348066413338">08066413338</a>
                    </p>

                    <p className="akn-contact-label">VISIT OUR HEAD OFFICE</p>
                    <address className="akn-contact-value akn-contact-address">
                        No 12 Akinlolu Street, Abiola Way, Ring-road, Ibadan, Oyo state,
                        Nigeria
                    </address>
                </div>

                <div className="akn-contact-formwrap">
                    <h2 className="akn-contact-form-title">Send us a message</h2>
                    <p className="akn-contact-required">Fields marked * are required.</p>

                    <form className="akn-contact-form" onSubmit={handleSubmit}>
                        {/* Honeypot */}
                        <input
                            type="checkbox"
                            name="botcheck"
                            className="akn-contact-honeypot"
                            tabIndex="-1"
                            autoComplete="off"
                            aria-hidden="true"
                        />

                        <label className="akn-contact-field">
                            <span>Full name *</span>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                            />
                        </label>

                        <label className="akn-contact-field">
                            <span>Email address *</span>
                            <input
                                type="email"
                                name="email"
                                placeholder="you@company.com"
                                autoComplete="email"
                                required
                            />
                        </label>

                        <label className="akn-contact-field">
                            <span>Phone number</span>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Your phone number"
                                autoComplete="tel"
                            />
                        </label>

                        <label className="akn-contact-field">
                            <span>Company / organisation</span>
                            <input
                                type="text"
                                name="company"
                                placeholder="Your company name"
                                autoComplete="organization"
                            />
                        </label>

                        <label className="akn-contact-field">
                            <span>Service of interest</span>
                            <select name="service" defaultValue="">
                                <option value="" disabled>
                                    Select a service
                                </option>
                                {services.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="akn-contact-field">
                            <span>Message *</span>
                            <textarea
                                name="message"
                                rows="5"
                                placeholder="Tell us about your project, location and requirements…"
                                required
                            />
                        </label>

                        <label className="akn-contact-consent">
                            <input type="checkbox" name="consent" required />
                            <span>
                                I agree to the{" "}
                                <Link to="/privacy-policy">Privacy policy</Link> and to being
                                contacted about my enquiry.
                            </span>
                        </label>

                        <button
                            type="submit"
                            className="akn-contact-btn"
                            disabled={sending}
                        >
                            {sending ? "Sending…" : "Send message"}
                        </button>

                        <p className="akn-contact-note">
                            Your message will be sent to our team by email.
                        </p>

                        <p
                            className={`akn-contact-status akn-contact-status--${status.type}`}
                            role="status"
                            aria-live="polite"
                        >
                            {status.message}
                        </p>
                    </form>
                </div>
            </section>

            {/* Steps */}
            <section className="akn-contact-steps">
                <h2 className="akn-contact-heading">A conversation is the first step</h2>
                <ol className="akn-contact-steps-list">
                    {steps.map((s, i) => (
                        <li className="akn-contact-step" key={s}>
                            <span>{s}</span>
                            {i < steps.length - 1 && (
                                <span className="akn-contact-arrow" aria-hidden="true">
                                    →
                                </span>
                            )}
                        </li>
                    ))}
                </ol>
            </section>
        </div>
    );
}

export default GetInTouch;