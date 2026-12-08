import "./Privacy.css";

const EFFECTIVE_DATE = "December 8, 2026";

/*
  Block types:
  { p: "text" }            paragraph
  { h: "text" }            small sub-heading
  { list: ["a", "b"] }     bullet list
  { contact: [[label, value], ...] }  labelled bullet list
*/
const sections = [
    {
        title: "Introduction",
        blocks: [
            {
                p: "Akinsub Nigeria Limited (“Akinsub”, “we”, “our”, or “us”) is committed to protecting the privacy and personal information of visitors to our website, clients, business partners, suppliers, and other individuals who interact with our company.",
            },
            {
                p: "This Privacy Policy explains how we collect, use, store, process, and protect personal information when you visit our website, contact us, request a quotation, or engage our services.",
            },
            {
                p: "By using our website or providing your personal information to us, you acknowledge that you have read and understood this Privacy Policy.",
            },
        ],
    },
    {
        title: "Information We Collect",
        blocks: [
            {
                p: "We may collect personal and business-related information when you interact with our website or communicate with us.",
            },
            { p: "The information we may collect includes:" },
            { h: "Personal Information" },
            {
                list: [
                    "Full name.",
                    "Email address.",
                    "Telephone number.",
                    "Contact address.",
                    "Other information you voluntarily provide through our contact forms or communications.",
                ],
            },
            { h: "Business Information" },
            {
                list: [
                    "Company or organisation name.",
                    "Business address.",
                    "Nature of business or project.",
                    "Project specifications and requirements.",
                    "Information submitted when requesting quotations or our professional services.",
                ],
            },
            { h: "Technical Information" },
            {
                p: "When you visit our website, certain technical information may be collected automatically, including:",
            },
            {
                list: [
                    "IP address.",
                    "Browser type and version.",
                    "Device information.",
                    "Website usage and browsing activities.",
                    "Pages visited and time spent on the website.",
                ],
            },
        ],
    },
    {
        title: "How We Use Your Information",
        blocks: [
            {
                p: "Akinsub Nigeria Limited may use the information collected for the following purposes:",
            },
            {
                list: [
                    "To respond to enquiries and customer requests.",
                    "To provide information about our industrial engineering services.",
                    "To prepare quotations, proposals, and project estimates.",
                    "To communicate with clients, suppliers, contractors, and business partners.",
                    "To manage projects and deliver contracted services.",
                    "To improve our website, customer experience, and business operations.",
                    "To comply with applicable legal and regulatory requirements.",
                    "To protect our business against fraudulent or unauthorised activities.",
                ],
            },
        ],
    },
    {
        title: "Legal Basis for Processing Information",
        blocks: [
            {
                p: "We process personal information in accordance with applicable data protection laws, including the Nigeria Data Protection Act 2023.",
            },
            {
                p: "Depending on the circumstances, our lawful basis for processing personal information may include:",
            },
            {
                list: [
                    "Your consent.",
                    "The performance of a contract or steps taken before entering into a contract.",
                    "Compliance with legal obligations.",
                    "Our legitimate business interests, provided these do not override your fundamental privacy rights.",
                ],
            },
        ],
    },
    {
        title: "Sharing of Personal Information",
        blocks: [
            {
                p: "Akinsub Nigeria Limited does not sell, rent, or trade personal information to third parties.",
            },
            {
                p: "However, we may share relevant information with trusted third parties where necessary to:",
            },
            {
                list: [
                    "Deliver our services and fulfil contractual obligations.",
                    "Work with authorised contractors, suppliers, and business partners.",
                    "Maintain our website and associated technology infrastructure.",
                    "Meet legal, regulatory, or governmental requirements.",
                    "Protect our legal rights, property, and business interests.",
                ],
            },
            {
                p: "Any such sharing will be limited to what is reasonably necessary for the relevant purpose.",
            },
        ],
    },
    {
        title: "Data Protection and Security",
        blocks: [
            {
                p: "We implement reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss, or misuse.",
            },
            {
                p: "While we make reasonable efforts to safeguard information, no method of electronic transmission or internet storage is completely secure. Therefore, we cannot guarantee absolute security of information transmitted through our website.",
            },
        ],
    },
    {
        title: "Data Retention",
        blocks: [
            {
                p: "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, including contractual, operational, administrative, and legal obligations.",
            },
            {
                p: "When information is no longer required, we will take reasonable steps to securely delete or anonymise it.",
            },
        ],
    },
    {
        title: "Your Data Protection Rights",
        blocks: [
            { p: "Subject to applicable laws, you may have the right to:" },
            {
                list: [
                    "Request access to personal information we hold about you.",
                    "Request correction of inaccurate or incomplete information.",
                    "Request deletion of personal information where legally applicable.",
                    "Withdraw consent where processing is based on consent.",
                    "Object to certain forms of data processing.",
                    "Request restriction of processing in applicable circumstances.",
                    "Request information about how your personal data is being processed.",
                    "Lodge a complaint with the relevant data protection authority.",
                ],
            },
            {
                p: "To exercise any of these rights, please contact us using the details provided below.",
            },
        ],
    },
    {
        title: "Cookies and Website Technologies",
        blocks: [
            {
                p: "Our website may use cookies and similar technologies to improve functionality, understand visitor behaviour, and enhance user experience.",
            },
            { p: "Cookies are small files stored on your device when you visit a website." },
            {
                p: "You may control or disable cookies through your browser settings. However, disabling certain cookies may affect some website functionalities.",
            },
            {
                p: "Where required by applicable law, we will obtain appropriate consent before using non-essential cookies.",
            },
        ],
    },
    {
        title: "Third-Party Websites",
        blocks: [
            {
                p: "Our website may contain links to external websites or third-party platforms.",
            },
            {
                p: "Akinsub Nigeria Limited is not responsible for the privacy practices, content, or security of external websites. We encourage visitors to review the privacy policies of any third-party websites they access.",
            },
        ],
    },
    {
        title: "Changes to This Privacy Policy",
        blocks: [
            {
                p: "We reserve the right to update or modify this Privacy Policy when necessary to reflect changes in our business operations, website functionality, or applicable legal requirements.",
            },
            {
                p: "Any updates will be published on this page, together with the revised effective date.",
            },
        ],
    },
    {
        title: "Contact Information",
        blocks: [
            {
                p: "For questions, concerns, or requests relating to this Privacy Policy or the handling of your personal information, please contact us through the following channels:",
            },
            { h: "Akinsub Nigeria Limited" },
            {
                contact: [
                    ["Head Office", "No. 12 Akinlolu Street, Abiola Way, Ring-road, Ibadan, Oyo State, Nigeria."],
                    ["Phone", "08039103016, 08066413338"],
                    ["Email", "akinsubnigeria@gmail.com"],
                ],
            },
        ],
    },
];

function renderBlock(block, index) {
    if (block.p) {
        return (
            <p key={index} className="akn-privacy-text">
                {block.p}
            </p>
        );
    }

    if (block.h) {
        return (
            <h3 key={index} className="akn-privacy-subheading">
                {block.h}
            </h3>
        );
    }

    if (block.list) {
        return (
            <ul key={index} className="akn-privacy-list">
                {block.list.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        );
    }

    if (block.contact) {
        return (
            <ul key={index} className="akn-privacy-list">
                {block.contact.map(([label, value]) => (
                    <li key={label}>
                        <strong>{label}:</strong> {value}
                    </li>
                ))}
            </ul>
        );
    }

    return null;
}

function Privacy() {
    return (
        <div className="akn-privacy-page">
            <section className="akn-privacy-hero">
                <p className="akn-privacy-hero__label">LEGAL / PRIVACY</p>
                <h1 className="akn-privacy-hero__title">Privacy policy</h1>
                <p className="akn-privacy-hero__subtitle">
                    Understanding how your enquiry information is handled.
                </p>
            </section>

            <section className="akn-privacy-body">
                <p className="akn-privacy-date">
                    <strong>Effective Date:</strong> {EFFECTIVE_DATE}
                </p>

                {sections.map((section) => (
                    <article key={section.title} className="akn-privacy-section">
                        <h2 className="akn-privacy-heading">{section.title}</h2>
                        {section.blocks.map(renderBlock)}
                    </article>
                ))}
            </section>
        </div>
    );
}

export default Privacy;