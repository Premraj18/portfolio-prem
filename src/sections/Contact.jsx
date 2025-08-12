import { useState } from "react";
import toast from 'react-hot-toast'

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (name == '' || email == '' || message == '') {
      toast.error("Please fill all the credentials!")
      return;
    }

    const formData = new FormData();
    formData.append("name", name)
    formData.append("email", email)
    formData.append("message", message)

    formData.append("access_key", "42bcee30-8516-4a68-a578-bb899ab0d921");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      toast.success("message sent successfully");
      setName('');
      setEmail('');
      setMessage('');
    } else {
      console.log("Error", data);
      toast.error(data.message);
    }
  };
  return (
    <section id="contact" className="section">
      <h2 className="h2 mb-6">Contact</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="card space-y-3">
          <input className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3" placeholder="Your name" required
            name='name'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input type="email" className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3" placeholder="Your email" required
            name='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3 min-h-[140px]" placeholder="Message" required
            name='message'
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type='submit' className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 transition shadow-glow">Send</button>
        </form>
        <div className="card space-y-2 text-neutral-300">
          <p>Phone: <a className="link" href="tel:+919153338951">+91 91533 38951</a></p>
          <p>Email: <a className="link" href="mailto:premrajprasad18@gmail.com">premrajprasad18@gmail.com</a></p>
          <p>GitHub: <a className="link" href="https://github.com/Premraj18" target="_blank" rel="noreferrer">github.com/Premraj18</a></p>
          <p>LinkedIn: <a className="link" href="https://www.linkedin.com/in/prem-raj-a802682a7/" target="_blank" rel="noreferrer">linkedin.com/in/prem-raj-a802682a7</a></p>
          <p>LeetCode: <a className="link" href="https://leetcode.com/u/Premraj18/" target="_blank" rel="noreferrer">leetcode.com/u/Premraj18</a></p>
        </div>
      </div>
    </section>
  )
}
