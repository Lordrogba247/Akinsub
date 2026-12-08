import { useState } from "react";
import "./CookieBanner.css";

const STORAGE_KEY = "akn-cookie-choice";

function getSavedChoice() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

function CookieBanner() {
    const [visible, setVisible] = useState(() => !getSavedChoice());

    const save = (choice) => {
        try {
            localStorage.setItem(STORAGE_KEY, choice);
        } catch {
            // Storage blocked: the banner just hides for this visit.
        }
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="akn-cookie" role="region" aria-label="Cookie notice">
            <p className="akn-cookie__text">
                This site uses only essential cookies needed for core features like page
                navigation and security. No optional tracking or advertising cookies are used.
            </p>

            <div className="akn-cookie__actions">
                <button
                    type="button"
                    className="akn-cookie__btn"
                    onClick={() => save("accepted")}
                >
                    Accept
                </button>
                <button
                    type="button"
                    className="akn-cookie__btn"
                    onClick={() => save("rejected")}
                >
                    Reject
                </button>
            </div>
        </div>
    );
}

export default CookieBanner;