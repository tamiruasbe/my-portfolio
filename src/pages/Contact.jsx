import { useState, useEffect, useRef } from "react";
import "./styles/Contact.css";

export default function Contact() {
  const [fields, setFields] = useState({
    clientName: "",
    clientPhone: "",
    clientEmail: "",
    clientMsg: "",
  });
  const [notified, setNotified] = useState(false);
  const primeInputRef = useRef(null);

  useEffect(() => {
    if (primeInputRef.current) {
      primeInputRef.current.focus();
    }
  }, []);

  const dispatchForm = (e) => {
    e.preventDefault();
    setNotified(true);
    setFields({
      clientName: "",
      clientPhone: "",
      clientEmail: "",
      clientMsg: "",
    });
  };

  return (
    <div className="contact-box">
      <h2 className="section-title">Let's Connect</h2>
      <p className="contact-intro">
        Have a question or looking to build something together? Send over a
        message.
      </p>

      {notified && (
        <div className="toast-notification">Message sent successfully!</div>
      )}

      <form onSubmit={dispatchForm} className="structured-form">
        <div className="field-unit">
          <input
            type="text"
            ref={primeInputRef}
            placeholder="Your Name"
            value={fields.clientName}
            onChange={(e) =>
              setFields({ ...fields, clientName: e.target.value })
            }
            required
          />
        </div>
        <div className="field-unit">
          <input
            type="tel"
            placeholder="Your Phone number"
            value={fields.clientPhone}
            onChange={(e) =>
              setFields({ ...fields, clientPhone: e.target.value })
            }
            required
          />
        </div>
        <div className="field-unit">
          <input
            type="email"
            placeholder="Your Email Address"
            value={fields.clientEmail}
            onChange={(e) =>
              setFields({ ...fields, clientEmail: e.target.value })
            }
            required
          />
        </div>
        <div className="field-unit">
          <textarea
            rows="6"
            placeholder="Detailed Message Details..."
            value={fields.clientMsg}
            onChange={(e) =>
              setFields({ ...fields, clientMsg: e.target.value })
            }
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">
          Transmit Message
        </button>
      </form>
    </div>
  );
}
