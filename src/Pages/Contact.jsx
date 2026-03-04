import { Form } from "react-router-dom";
import "./Contact.css";

export const ContactData = async ({ request }) => {
  try {
    const formData = await request.formData();

    const data = {
      username: formData.get("username"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    console.log(data);

    return null;
  } catch (error) {
    console.log(error);
  }
};

export const Contact = () => {
  return (
    <section className="page contact-page">
      <div className="contact-container">
        <h1>Contact Us</h1>
        <p>Have questions? We'd love to hear from you.</p>

        <div className="contact-content">
          
          <div className="contact-info">
            <p>Email:support@myapp.com</p>
            

            <p>Location:Mumbai, India</p>
            

            <p>Phone:+91 98765 43210</p>
            
          </div>

          <Form method="post" action="/contact" className="contact-form">
            <input 
              type="text" 
              name="username"
              placeholder="Your Name" 
              required 
            />

            <input 
              type="email" 
              name="email"
              placeholder="Your Email" 
              required 
            />

            <textarea 
              name="message"
              placeholder="Your Message" 
              rows="4" 
              required
            ></textarea>

            <button type="submit">Send Message</button>
          </Form>

        </div>
      </div>
    </section>
  );
};