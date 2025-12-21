import React, { useState } from "react";
import "./ContactUs.css";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";


const ContactUs = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        setTimeout(() => {
            setFeedback("Your message has been sent successfully!");
            setFormData({ name: "", email: "", message: "" });
            setIsSubmitting(false);
        }, 2000);
    };

    return (
        <>
        <div className="contact-us">
            <div className="contact-left">
                <h2>Contact Us</h2>
                <div className="contact-item">
                    <FaPhone className="icon" />
                    <span>+91 9876543210 </span>
                </div>
                <div className="contact-item">
                    <FaEnvelope className="icon" />
                    <span>mzpsmartcarhub@gmail.com</span>
                </div>
                <div className="contact-item">
                    <FaMapMarkerAlt className="icon" />
                    <span>Bengaluru, India</span>
                </div>
                
                <div className="map-container">
                    <iframe src="https://www.google.com/maps/place/Bengaluru,+Karnataka,+India" width="100%" height="300" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>

            <div className="contact-right">
                <form onSubmit={handleSubmit} className="contact-form">
                    <label htmlFor="name">Your Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="email">Your Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="message">Your Message</label>
                    <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    ></textarea>

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Send"}
                    </button>
                </form>
                {feedback && <p className="feedback-message">{feedback}</p>}
            </div>
        </div>
        </>
    );
};

export default ContactUs;
