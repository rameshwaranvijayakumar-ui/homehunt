import { useState } from 'react'
 
export function About() {
  return (
    <section className="info-section" id="about">
      <h2>About HomeHunt</h2>
 
      <p className="info-intro">
        HomeHunt helps you find the right rental home quickly — without
        brokers, without confusion.
      </p>
 
      <div className="info-cards">
        <div className="info-card">
          <h3>🏠 Wide Choice</h3>
          <p>Apartments, houses and villas in many cities, all in one place.</p>
        </div>
 
        <div className="info-card">
          <h3>🔍 Easy Search</h3>
          <p>Filter by location, type, rent and bedrooms in seconds.</p>
        </div>
 
        <div className="info-card">
          <h3>📅 Quick Visits</h3>
          <p>Send a visit request with your preferred date in one click.</p>
        </div>
      </div>
    </section>
  )
}
 
const faqItems = [
  {
    question: 'How do I book a property?',
    answer:
      'Create a free account, login, open any property and click Book Now. You can also send a site visit request with your preferred date.'
  },
  {
    question: 'Can I save properties for later?',
    answer:
      'Yes. Click the Save button on any property. Your saved properties are listed in Dashboard → Saved Properties.'
  },
  {
    question: 'How do I list my own property?',
    answer:
      'Login and open Dashboard → My Listings → Add New Property. Add details and photos, and it will appear on the Home page.'
  },
  {
    question: 'I forgot my password. What should I do?',
    answer:
      'On the Login page click "Forgot Password?" and follow the steps to set a new password.'
  },
  {
    question: 'Is my data stored on a server?',
    answer:
      'This is a demo version. Your data is stored only in this browser, so it is not shared with other devices.'
  }
]
 
export function Faq() {
  const [openIndex, setOpenIndex] = useState(null)
 
  return (
    <section className="info-section faq-section" id="faq">
      <h2>Frequently Asked Questions</h2>
 
      <div className="faq-list">
        {faqItems.map((item, index) => (
          <div className="faq-item" key={item.question}>
            <button
              className="faq-question"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span>{item.question}</span>
              <span>{openIndex === index ? '−' : '+'}</span>
            </button>
 
            {openIndex === index && (
              <p className="faq-answer">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
 
export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
 
  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
  }
 
  return (
    <section className="info-section" id="contact">
      <h2>Contact Us</h2>
 
      <div className="contact-grid">
        <div className="contact-details">
          <p>
            Have a question? Send us a message and we will get back to you.
          </p>
          <p>📧 support@homehunt.example</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Chennai, Tamil Nadu</p>
        </div>
 
        <form className="contact-form" onSubmit={handleSubmit}>
          {sent && (
            <div className="success-msg">
              ✅ Thank you! Your message has been sent.
            </div>
          )}
 
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
 
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
 
          <textarea
            rows="4"
            placeholder="Your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
 
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}