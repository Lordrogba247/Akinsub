import { Link } from "react-router-dom";
import "./TermsOfUse.css";

function TermsOfUse() {
  return (
    <div className="akn-terms-page">
      {/* Hero */}
      <section className="akn-terms-hero">
        <p className="akn-terms-hero-label">LEGAL / WEBSITE USE</p>
        <h1 className="akn-terms-hero-title">Terms of use</h1>
        <p className="akn-terms-hero-text">
          Guidance for using the Akinsub website and its content.
        </p>
      </section>

      {/* Body */}
      <section className="akn-terms-body">
        <p className="akn-terms-date">
          <strong>Effective Date:</strong> December 8, 2026
        </p>

        <div className="akn-terms-block">
          <h2>Introduction</h2>
          <p>
            Welcome to the official website of Akinsub Nigeria Limited
            (&quot;Akinsub&quot;, &quot;we&quot;, &quot;our&quot;, or
            &quot;us&quot;).
          </p>
          <p>
            Akinsub Nigeria Limited provides professional industrial
            engineering, fabrication, installation, and technical contracting
            services, including:
          </p>
          <ul>
            <li>Pipe Fitting and Welding.</li>
            <li>Metal Fabrication.</li>
            <li>Industrial Installation.</li>
            <li>Fabrication and Installation.</li>
            <li>HVAC and Ductwork.</li>
            <li>Fire Protection Services.</li>
          </ul>
          <p>These Terms of Use govern your access to and use of our website.</p>
          <p>
            By accessing or using this website, you agree to comply with these
            Terms. If you do not agree with any part of these Terms, please
            discontinue using the website.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Purpose of the Website</h2>
          <p>
            This website is designed to provide information about Akinsub
            Nigeria Limited, its services, areas of expertise, business
            activities, and contact information.
          </p>
          <p>Visitors may use the website to:</p>
          <ul>
            <li>Learn about our industrial engineering services.</li>
            <li>Make general enquiries.</li>
            <li>Request quotations or project consultations.</li>
            <li>Contact our representatives.</li>
            <li>Explore potential business and contractual opportunities.</li>
          </ul>
          <p>
            Information provided on this website is for general informational
            purposes and does not automatically constitute a contractual offer
            or commitment to provide services.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Use of Website</h2>
          <p>You agree to use this website responsibly and for lawful purposes.</p>
          <p>You must not:</p>
          <ul>
            <li>Use the website for fraudulent, illegal, or unauthorised activities.</li>
            <li>Attempt to gain unauthorised access to the website or its systems.</li>
            <li>Distribute malicious software, viruses, or harmful code.</li>
            <li>Interfere with the website&apos;s functionality or security.</li>
            <li>Copy, reproduce, or commercially exploit website content without permission.</li>
            <li>Submit false, misleading, or inaccurate information through our contact channels.</li>
          </ul>
          <p>
            We reserve the right to restrict access to the website where misuse
            or suspicious activity is identified.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Services and Project Engagements</h2>
          <p>
            Akinsub Nigeria Limited offers industrial engineering and technical
            contracting services, including pipe fitting, welding, metal
            fabrication, industrial installation, HVAC systems, ductwork, and
            fire protection services.
          </p>
          <p>
            All services are subject to project assessment, technical
            requirements, availability, agreed specifications, and contractual
            arrangements.
          </p>
          <p>
            Any quotation, proposal, or estimate provided by us shall be
            subject to its stated validity period, scope, pricing, and
            conditions.
          </p>
          <p>
            A formal agreement, purchase order, or other written confirmation
            may be required before work commences.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Accuracy of Information</h2>
          <p>
            We make reasonable efforts to ensure that information published on
            this website is accurate and up to date.
          </p>
          <p>
            However, we do not guarantee that all website content will always
            be complete, current, or free from errors.
          </p>
          <p>
            Service descriptions, project information, images, and other
            materials are provided for general guidance and may be updated or
            modified without prior notice.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Intellectual Property Rights</h2>
          <p>Unless otherwise stated, all content on this website, including:</p>
          <ul>
            <li>Text and written materials.</li>
            <li>Company logos and branding.</li>
            <li>Images and graphics.</li>
            <li>Website design and layout.</li>
            <li>Company profiles and promotional materials.</li>
          </ul>
          <p>are owned by or used under licence by Akinsub Nigeria Limited.</p>
          <p>
            You may not reproduce, distribute, modify, publish, or commercially
            exploit any website content without obtaining prior written
            permission from the company, except where permitted by applicable
            law.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Third-Party Links</h2>
          <p>
            Our website may contain links to external websites and third-party
            resources for convenience and informational purposes.
          </p>
          <p>
            We do not control or endorse all content, services, or policies
            available on these external platforms.
          </p>
          <p>
            Accessing third-party websites is at your own discretion and
            subject to their respective terms and conditions.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Limitation of Liability</h2>
          <p>
            To the extent permitted by applicable law, Akinsub Nigeria Limited
            shall not be liable for any direct or indirect loss, damage, or
            inconvenience arising from:
          </p>
          <ul>
            <li>The use of or inability to access this website.</li>
            <li>Reliance on general information published on the website.</li>
            <li>Errors, omissions, or temporary interruptions in website availability.</li>
            <li>Unauthorised access to or alteration of information transmitted through the website.</li>
            <li>The use of third-party websites linked from our platform.</li>
          </ul>
          <p>
            Nothing in these Terms excludes or limits any liability that cannot
            legally be excluded or limited under applicable Nigerian law.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Website Availability</h2>
          <p>
            We endeavour to keep our website accessible and operational at all
            times.
          </p>
          <p>
            However, we do not guarantee uninterrupted availability and reserve
            the right to temporarily suspend, modify, update, or discontinue
            any part of the website for maintenance, security, or operational
            reasons.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Indemnification</h2>
          <p>
            You agree to indemnify and hold Akinsub Nigeria Limited, its
            directors, employees, representatives, and authorised agents
            harmless against reasonable claims, liabilities, losses, and
            expenses arising from your unlawful use of the website, violation
            of these Terms, or infringement of third-party rights.
          </p>
          <p>This provision applies only to the extent permitted by applicable law.</p>
        </div>

        <div className="akn-terms-block">
          <h2>Privacy and Personal Information</h2>
          <p>
            Your use of this website is also governed by our{" "}
            <Link to="/privacy-policy">Privacy Policy</Link>, which explains
            how we collect, process, use, and protect personal information.
          </p>
          <p>
            By using our website, you acknowledge that you have had the
            opportunity to review our Privacy Policy.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Governing Law</h2>
          <p>
            These Terms of Use shall be governed by and interpreted in
            accordance with the laws of the Federal Republic of Nigeria.
          </p>
          <p>
            Any dispute arising from the use of this website shall be subject
            to the jurisdiction of the competent courts in Nigeria.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Changes to These Terms</h2>
          <p>
            Akinsub Nigeria Limited reserves the right to revise or update
            these Terms of Use at any time.
          </p>
          <p>
            Changes will become effective once published on this page. We
            encourage visitors to review these Terms periodically.
          </p>
        </div>

        <div className="akn-terms-block">
          <h2>Contact Information</h2>
          <p>
            For questions, clarifications, complaints, or concerns regarding
            these Terms of Use or the services provided by Akinsub Nigeria
            Limited, please contact us:
          </p>
          <p>
            <strong>Akinsub Nigeria Limited</strong>
          </p>
          <ul>
            <li>
              <strong>Head Office:</strong> No. 12 Akinlolu Street, Abiola Way,
              Ring-road, Ibadan, Oyo State, Nigeria.
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a href="tel:+2348039103016">08039103016</a>,{" "}
              <a href="tel:+2348066413338">08066413338</a>
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:akinsubnigeria@gmail.com">
                akinsubnigeria@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default TermsOfUse;