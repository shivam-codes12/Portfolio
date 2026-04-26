import { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { RiCheckboxCircleLine, RiErrorWarningLine, RiSendPlaneFill } from "react-icons/ri";

const ContactForm = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          form.current.reset();
          setStatus({
            type: "success",
            message: "Message sent successfully. I will get back to you soon.",
          });
        },
        (error) => {
          console.error(error?.text || error);
          setStatus({
            type: "error",
            message: "Message could not be sent right now. Please email me directly.",
          });
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <section id="contact" className="section-container contact-form-section">
      <div className="section-heading reveal">
        <span className="section-kicker">Contact</span>
        <h2 className="section-title">Have an idea worth building?</h2>
        <p className="section-copy">
          Send a quick message, share a role, or start a conversation about a
          product you want to bring to life.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-aside reveal">
          <span>Direct email</span>
          <a href="mailto:shivamtripathi504@gmail.com">shivamtripathi504@gmail.com</a>
          <p>
            I am open to frontend, full-stack, and MERN development
            opportunities where thoughtful UI and reliable engineering both
            matter.
          </p>
        </div>

        <form ref={form} onSubmit={sendEmail} className="contact-form reveal">
          <label>
            <span>Your Name</span>
            <input type="text" name="user_name" required placeholder="Enter your name" />
          </label>

          <label>
            <span>Email Address</span>
            <input type="email" name="user_email" required placeholder="you@example.com" />
          </label>

          <label>
            <span>Message</span>
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Tell me about the project, role, or opportunity"
            ></textarea>
          </label>

          {status && (
            <p className={`form-status ${status.type}`}>
              {status.type === "success" ? <RiCheckboxCircleLine /> : <RiErrorWarningLine />}
              {status.message}
            </p>
          )}

          <button type="submit" disabled={loading} className="magnetic-button form-button">
            {loading ? (
              <>
                <i className="ri-loader-4-line loading-icon"></i>
                Sending
              </>
            ) : (
              <>
                <RiSendPlaneFill />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
