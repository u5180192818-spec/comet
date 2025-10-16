import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>
        We'd love to hear from you! Whether you have questions, feedback, or suggestions about Comet, our knowledge sharing platform, feel free to reach out.
      </p>
      <div className="contact-info">
        <h2>Get in Touch</h2>
        <p><strong>Email:</strong> support@cometplatform.com</p>
        <p><strong>Phone:</strong> +1 (555) 123-4567</p>
        <p><strong>Address:</strong> 123 Knowledge Street, Learning City, LC 12345</p>
      </div>
      <p>
        For inquiries about partnerships, technical support, or general questions, please email us at the address above. We aim to respond within 24 hours.
      </p>
      <p>
        Follow us on social media for the latest updates and community discussions!
      </p>
    </div>
  );
};

export default Contact;
