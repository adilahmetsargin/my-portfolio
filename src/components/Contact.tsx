import { useState, type ChangeEvent, type FormEvent } from "react";
import "./../styles/contact.css";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<string | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("Contact form submitted", form);
    setStatus("Thanks! I will respond soon.");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Contact</h2>
      <p className="section-sub">
        Interested in working together? Send me a short message.
      </p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          <span className="label-text">Name</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          <span className="label-text">Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          <span className="label-text">Message</span>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
          />
        </label>
        <div className="form-actions">
          <button className="btn btn-primary" type="submit">
            Send Message
          </button>
          {status && <span className="status">{status}</span>}
        </div>
      </form>
    </section>
  );
}
