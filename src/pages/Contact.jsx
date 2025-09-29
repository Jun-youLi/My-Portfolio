// Validated form + live character count + quick actions.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import SectionTitle from "../components/SectionTitle";
import { profile } from "../data/profile";

export default function Contact() {
  const [form, setForm] = useState({ firstName:"", lastName:"", email:"", phone:"", message:"" });
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (name === "message") setCount(value.length);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // Basic client-side validation example (assignment requires capture + redirect).
    if (!/\S+@\S+\.\S+/.test(form.email)) return alert("Please enter a valid email.");
    console.log("Captured message:", form);
    alert("Thanks! Your message was captured. Redirecting to Home.");
    navigate("/");
  };

  return (
    <AnimatedPage>
      <SectionTitle title="Contact" subtitle="Let’s build something" />

      <form onSubmit={onSubmit} className="contact-form">
        <input name="firstName" placeholder="First Name" onChange={onChange} required />
        <input name="lastName" placeholder="Last Name" onChange={onChange} required />
        <input name="email" type="email" placeholder="Email Address" onChange={onChange} required />
        <input name="phone" type="tel" placeholder="Contact Number" onChange={onChange} />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          maxLength={600}
          onChange={onChange}
          required
        />
        <div className="muted" style={{ textAlign: "right" }}>{count}/600</div>
        <button className="btn primary" type="submit">Send</button>
      </form>

      <div style={{ marginTop: 16, textAlign: "center" }}>
        <p className="muted">Or reach me directly:</p>
        <p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a> • {profile.phone}
        </p>
      </div>
    </AnimatedPage>
  );
}
