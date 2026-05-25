import { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import PageTransition from "../components/PageTransition.jsx";
import { api } from "../services/api.js";
import "../styles/Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    if (form.message.length < 10) {
      setStatus({
        type: "error",
        text: "Message must be at least 10 characters.",
      });
      return;
    }
    try {
      setLoading(true);
      await api.sendMessage(form);
      setStatus({
        type: "success",
        text: "Message sent successfully. I will reply soon!",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
      <section className="section contact-section">
        <div className="contact-info glass">
          <p className="eyebrow">Contact</p>
          <h1>Have a project in mind?</h1>
          <p>
            Send a message for freelance work, full-time opportunities,
            collaborations, or technical consulting.
          </p>
          <div className="contact-detail">
            <FaEnvelope /> fibarelorm@gmail.com
          </div>
          <div className="contact-detail">
            <FaMapMarkerAlt /> Remote / Worldwide
          </div>
        </div>
        <form className="contact-form glass" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </label>
          <label>
            Subject
            <input
              required
              name="subject"
              value={form.subject}
              onChange={handleChange}
            />
          </label>
          <label>
            Message
            <textarea
              required
              rows="6"
              name="message"
              value={form.message}
              onChange={handleChange}
            />
          </label>
          {status.text && (
            <div className={`toast ${status.type}`}>{status.text}</div>
          )}
          <button className="btn primary" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>
    </PageTransition>
  );
}

export default Contact;
