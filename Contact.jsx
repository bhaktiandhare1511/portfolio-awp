import React from "react";

export default function Contact() {
  const handleSubmit = e => {
    e.preventDefault();
    alert("✅ Thank you! Your message has been sent.");
    e.target.reset();
  };

  return (
    <main>
      <section>
        <h2>Contact Me</h2>
        <p className="contact-intro">
          Reach out via email <strong>bhaktiandhare1511@gmail.com</strong> or phone <strong>+91-9307495515</strong>.
        </p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" placeholder="Your Name" required />
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="you@example.com" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" rows="5" placeholder="Write your message..." required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </main>
  );
}
