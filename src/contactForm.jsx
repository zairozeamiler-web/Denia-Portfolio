import { useState } from "react";

// Validated form (frontend demo only)
export default function ContactForm() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

   const isValidEmail = (value) => {
    const email = value.trim();
    const at = email.indexOf("@");
    const dot = email.lastIndexOf(".");
    return at > 0 && dot > at + 1 && dot < email.length - 1 && !email.includes(" ");
};

const validate = (v) => {
    const e = {};
    if (v.name.trim().length < 2) e.name = "Please enter at least 2 characters.";
    if (!isValidEmail(v.email)) e.email = "Enter a valid email like name@example.com.";
    if (!v.message.trim()) e.message = "Enter a message/feedback.";
    return e;
};

    function handleSubmit(ev) {
        ev.preventDefault();
        const e = validate(form);
        setErrors(e);
        if (Object.keys(e).length === 0) { setSent(true); setForm({ name: "", email: "", message: "" }); }
        else setSent(false);
    }

    const update = (field) => (ev) => setForm({ ...form, [field]: ev.target.value });

    return (
        <section id="contact" className="contact">
            <p className="section-number">04 / CONTACT</p>
            <h2>Send Feedback</h2>
            <form onSubmit={handleSubmit} noValidate>
                <label>Name
                    <input value={form.name} onChange={update("name")} />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                </label>
                <label>Email
                    <input type="email" value={form.email} onChange={update("email")} />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                </label>
                <label>Message
                    <textarea rows="4" value={form.message} onChange={update("message")} />
                    {errors.message && <span className="field-error">{errors.message}</span>}
                </label>
                <button className="btn" type="submit">Send</button>
                {sent && <p className="form-ok">Thanks! (Demo only: nothing was actually sent.)</p>}
            </form>
        </section>
    );
}
