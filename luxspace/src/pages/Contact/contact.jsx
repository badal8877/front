import "./contact.css";

import whatsappIcon from "../../assets/contact/whatsaap.png";

const WHATSAPP_NUMBER = "6205260473";
const COMPANY_EMAIL = "info@yourcompany.com";
const COMPANY_PHONE = "+91 XXXXXXXXXX";

function Contact() {

  // Open WhatsApp with a pre-filled message
  const openWhatsApp = (message) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Submit enquiry through WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const interest = formData.get("interest");
    const source = formData.get("source");
    const message = formData.get("message");

    const enquiry = `
Hello, I would like to enquire about your services.

Name: ${name}
Email: ${email}
Phone: ${phone}
Interest: ${interest}
Source: ${source}

Message: ${message || "Not provided"}
`;

    openWhatsApp(enquiry);
  };

  // Preferred contact method
  const handleContactMethod = (e) => {
    const method = e.target.value;

    if (method === "WhatsApp") {
      openWhatsApp(
        "Hello, I would like to know more about your services."
      );
    }

    if (method === "Email") {
      window.location.href = `mailto:${COMPANY_EMAIL}`;
    }

    if (method === "Phone") {
      window.location.href = `tel:${COMPANY_PHONE.replace(/\s/g, "")}`;
    }
  };

  return (
    <div className="contact-page">

      <div className="contact-container">

        {/* LEFT SECTION - CONTACT FORM */}

        <section className="contact-form-section">

          <h1>Let's Start a Conversation.</h1>

          <p className="contact-subtitle">
            Please fill out this form, and we'll get in touch.
          </p>

          <form onSubmit={handleSubmit}>

            {/* NAME */}

            <div className="contact-form-group">
              <label>
                Name: <span>*</span>
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            {/* EMAIL */}

            <div className="contact-form-group">
              <label>
                Email: <span>*</span>
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* PHONE */}

            <div className="contact-form-group">
              <label>
                Phone Number: <span>*</span>
              </label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            {/* INTEREST */}

            <div className="contact-form-group">
              <label>
                Select your interest: <span>*</span>
              </label>

              <select
                name="interest"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  - Select your interest -
                </option>

                <option value="Architecture">
                  Architecture
                </option>

                <option value="Interior Design">
                  Interior Design
                </option>

                <option value="Residential Projects">
                  Residential Projects
                </option>

                <option value="Commercial Projects">
                  Commercial Projects
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            {/* SOURCE */}

            <div className="contact-form-group">
              <label>
                Where did you hear about us? <span>*</span>
              </label>

              <select
                name="source"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select an option
                </option>

                <option value="Google">Google</option>
                <option value="Social Media">Social Media</option>
                <option value="Referral">Referral</option>
                <option value="Friends">Friends</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* MESSAGE */}

            <div className="contact-form-group">
              <label>Message:</label>

              <textarea
                name="message"
                rows="4"
                placeholder="Tell us about your project..."
              />
            </div>

            {/* ACTION BUTTONS */}

            <div className="contact-button-group">

              <button
                type="submit"
                className="contact-submit-btn"
              >
                Submit Enquiry <span>↗</span>
              </button>

              <button
                type="button"
                className="contact-whatsapp-btn"
                onClick={() =>
                  openWhatsApp(
                    "Hello, I would like to know more about your services."
                  )
                }
              >
                <img
                  src={whatsappIcon}
                  alt="WhatsApp"
                />

                Chat on WhatsApp
              </button>

            </div>

          </form>

        </section>

        {/* RIGHT SECTION - COMPANY DETAILS */}

        <aside className="contact-details-section">

          <h2>Visit Us.</h2>

          {/* PHONE AND EMAIL */}

          <div className="contact-info">

            <p>
              <strong>Call</strong>{" "}
              <a href={`tel:${COMPANY_PHONE.replace(/\s/g, "")}`}>
                {COMPANY_PHONE}
              </a>
            </p>

            <p>
              <strong>Email</strong>{" "}
              <a href={`mailto:${COMPANY_EMAIL}`}>
                {COMPANY_EMAIL}
              </a>
            </p>

          </div>

          {/* ADDRESS */}

          <div className="contact-address">
            Your Office Address,<br />
            City, State,<br />
            India - PIN
          </div>

          {/* WHATSAPP CONTACT */}

          <div className="contact-whatsapp-info">

            <p>Have a quick question?</p>

            <button
              onClick={() =>
                openWhatsApp(
                  "Hello, I would like to connect with your team."
                )
              }
            >
              <img
                src={whatsappIcon}
                alt="WhatsApp"
              />

              Connect with us on WhatsApp ↗
            </button>

          </div>

        </aside>

      </div>

    </div>
  );
}

export default Contact;
