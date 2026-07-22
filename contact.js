const contactContent = `
  <h3>Get in Touch</h3>
  <p>You can reach us by filling out the form below. We will respond as soon as possible.</p>
  <form>
    <input type="text" placeholder="Your Name" required>
    <input type="email" placeholder="Your Email" required>
    <textarea rows="5" placeholder="Your Message" required></textarea>
    <button type="submit">Send Message</button>
  </form>
`;

document.getElementById("contact-section").innerHTML = contactContent;
