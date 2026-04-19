import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import '/src/contact.css';

const ContactPage = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState(''); // success or error message
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const result = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,     // or process.env.REACT_APP_...
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      console.log('SUCCESS!', result.status, result.text);
      setStatus('Thank you! Your quote request has been sent successfully.');
      formRef.current.reset(); // clear the form
    } catch (error) {
      console.error('FAILED...', error);
      setStatus('Sorry, something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="hold">
        <div className="i-cm-c">
          <div className="txt-cm-c">
            <div className="i-txt-b-c">Get in Touch</div>
            <div className="i-txt-s-c">
              Ready to upgrade your hardware? Contact us for expert consultation and competitive pricing
            </div>
          </div>
        </div>

        <div className="mob-form">
          <div className="mbf">
            <div className="grid-mbf info">
              <div className="contact-card">
                <h2 className="title">Contact Information</h2>

                <div className="item">
                  <div className="icon">📞</div>
                  <div className="content">
                    <div className="label">Phone</div>
                    <div className="value">+233 244 430 967</div>
                  </div>
                </div>

                <div className="item">
                  <div className="icon">✉️</div>
                  <div className="content">
                    <div className="label">Email</div>
                    <div className="value">info@jomacsit.com</div>
                  </div>
                </div>

                <div className="item">
                  <div className="icon">📍</div>
                  <div className="content">
                    <div className="label">Location</div>
                    <div className="value">Accra, Ghana</div>
                  </div>
                </div>

                <h3 className="section-title">Business Hours</h3>

                <table className="hours-table">
                  <tbody>
                    <tr>
                      <td className="day">Monday - Friday</td>
                      <td className="time">8:00 AM - 6:00 PM</td>
                    </tr>
                    <tr>
                      <td className="day">Saturday</td>
                      <td className="time">9:00 AM - 4:00 PM</td>
                    </tr>
                    <tr>
                      <td className="day">Sunday</td>
                      <td className="time closed">Closed</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid-mbf quote">
              <div className="quote-form-container">
                <h2 className="quote-title">Request a Quote</h2>
                <p className="quote-subtitle">
                  Tell us about your requirements and we'll provide you with a customized solution and competitive pricing.
                </p>

                <form className="quote-form" ref={formRef} onSubmit={sendEmail}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"          // ← important: match your template {{fullName}}
                        id="fullName"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        placeholder="+233-XXX-XXX-XXXX"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="company">Company</label>
                      <input
                        type="text"
                        name="company"
                        id="company"
                        placeholder="Your Company Name"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="solution">Solution Interested In *</label>
                    <select name="solution" id="solution" required>
                      <option value="" disabled selected>
                        Select a solution...
                      </option>
                      <option value="web-development">Web Development</option>
                      <option value="mobile-app">Mobile App Development</option>
                      <option value="ui-ux">UI/UX Design</option>
                      <option value="digital-marketing">Digital Marketing</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      name="message"
                      id="message"
                      rows={5}
                      placeholder="Tell us about your requirements, budget, timeline, and any specific needs..."
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Sending...' : 'Send Request'}
                  </button>
                </form>

                {status && (
                  <p
                    style={{
                      marginTop: '1rem',
                      color: status.includes('success') ? 'green' : 'red',
                      textAlign: 'center',
                    }}
                  >
                    {status}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;