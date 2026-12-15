import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { userData } from "../../constants/userData";
import Icon from "../Icon";

const emptyForm = { name: "", email: "", message: "" };

const buttonText = {
  idle: "Send message",
  sending: "Sending…",
  sent: "Message sent",
  error: "Try again",
};

const ContactForm = () => {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending" || status === "sent") return;
    setStatus("sending");
    try {
      // Loaded on demand: most visitors never send a message.
      const { send } = await import("@emailjs/browser");
      await send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_APP_EMAILJS_USER_ID,
      );
      setForm(emptyForm);
      setStatus("sent");
    } catch (error) {
      console.error("Contact form failed to send:", error);
      setStatus("error");
    }
  };

  const isSending = status === "sending";

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="contact-name">Full name</label>
        <input
          id="contact-name"
          type="text"
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          readOnly={isSending}
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          type="email"
          name="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          readOnly={isSending}
          required
        />
      </div>
      <div className="input-group">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          readOnly={isSending}
          required
        />
      </div>
      <button
        type="submit"
        className={`primary-button send-btn is-${status}`}
        aria-disabled={isSending || status === "sent"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status}
            className="send-label"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
          >
            {buttonText[status]}
            <Icon name={status === "sent" ? "check" : "send"} />
          </motion.span>
        </AnimatePresence>
      </button>
      <div className="form-status" role="status">
        {status === "sent" && <p>Thanks, your message is on its way to me.</p>}
        {status === "error" && (
          <p className="form-error">
            Your message wasn&apos;t sent, and your text is still here. Try
            again, or email{" "}
            <a href={`mailto:${userData.socials.email}`}>
              {userData.socials.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
