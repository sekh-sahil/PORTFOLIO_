
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import {
  MapPin,
  Code2,
  Lightbulb,
  Rocket,
  GraduationCap,
  Send
} from 'lucide-react';

import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import seedProjects from '../data/projects';
import { skills, experience } from '../data/portfolio';

// EMAILJS CONFIGURATION
// These values come from the portfolio root .env.local file.
const EMAILJS_SERVICE_ID = (
  import.meta.env.VITE_EMAILJS_SERVICE_ID || ''
).trim();

const EMAILJS_TEMPLATE_ID = (
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ''
).trim();

const EMAILJS_PUBLIC_KEY = (
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''
).trim();


// ABOUT SECTION
export function About() {
  return (
    <section className="content-section" id="about">
      <SectionTitle
        eyebrow="A LITTLE ABOUT ME"
        title="Curious mind."
        accent="Builder's mindset."
      />

      <div className="about-grid">
        <motion.div
          className="about-lead"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="eyebrow-icon">
            <Code2 />
          </span>

          <h3>
            Turning ideas into <em>real experiences.</em>
          </h3>

          <p>
            I'm a Computer Science and Engineering student who enjoys
            building useful digital products, understanding how systems
            work, and learning by creating. I like bringing frontend
            experiences and backend logic together.
          </p>

          <p>
            My current interests include full-stack development,
            AI-assisted experiences, machine learning and geo-spatial
            technology.
          </p>
        </motion.div>

        <div className="about-values">
          <div>
            <Lightbulb />
            <b>Learn continuously</b>
            <p>
              Stay curious, explore new tools and strengthen fundamentals.
            </p>
          </div>

          <div>
            <Rocket />
            <b>Build with purpose</b>
            <p>
              Turn practical problems into clean, usable applications.
            </p>
          </div>

          <div>
            <GraduationCap />
            <b>Grow through research</b>
            <p>
              Connect engineering skills with experimentation and analysis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


// SKILLS SECTION
export function Skills() {
  return (
    <section className="content-section" id="skills">
      <SectionTitle
        eyebrow="WHAT I WORK WITH"
        title="Skills &"
        accent="toolkit."
      />

      <div className="skill-grid">
        {skills.map((s, i) => (
          <motion.div
            className="skill-card"
            key={s.group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <span className="skill-number">0{i + 1}</span>

            <h3>{s.group}</h3>

            <div className="tags">
              {s.items.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


// PROJECTS SECTION
export function Projects() {
  const [projects, setProjects] = useState(seedProjects);

  useEffect(() => {
    const base = import.meta.env.VITE_API_URL;

    if (!base) return;

    fetch(`${base}/api/projects`)
      .then((response) => {
        return response.ok ? response.json() : null;
      })
      .then((data) => {
        if (Array.isArray(data?.projects)) {
          setProjects([
            ...seedProjects,
            ...data.projects
          ]);
        }
      })
      .catch((error) => {
        console.error('Could not load admin projects:', error);
      });
  }, []);

  return (
    <section className="content-section" id="projects">
      <SectionTitle
        eyebrow="SELECTED WORK"
        title="Things I've"
        accent="built."
      />

      <p className="section-intro">
        A selection of projects across full-stack development,
        AI, machine learning and geo-spatial research.
      </p>

      <div className="project-grid">
        {projects.map((p, i) => (
          <ProjectCard
            key={p._id || p.name}
            project={p}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}


// EXPERIENCE SECTION
export function Experience() {
  return (
    <section className="content-section" id="experience">
      <SectionTitle
        eyebrow="THE JOURNEY SO FAR"
        title="Learning by"
        accent="doing."
      />

      <div className="timeline">
        {experience.map((e, i) => (
          <motion.article
            className="timeline-item"
            key={e.title}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="timeline-dot" />

            <div className="timeline-meta">
              {e.period}
            </div>

            <h3>{e.title}</h3>

            <b>{e.place}</b>

            <p>{e.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}


// CONTACT SECTION - EMAILJS
export function Contact() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  function updateField(event) {
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));

    if (status) {
      setStatus(null);
    }
  }

  async function submitForm(event) {
    event.preventDefault();

    // Check EmailJS configuration.
    if (
      !EMAILJS_SERVICE_ID ||
      !EMAILJS_TEMPLATE_ID ||
      !EMAILJS_PUBLIC_KEY
    ) {
      setStatus({
        type: 'error',
        message:
          'Email service is not configured. Please check your EmailJS settings in .env.local.'
      });

      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      // These variable names must match your EmailJS template.
      const templateParams = {
        from_name: values.name.trim(),
        from_email: values.email.trim(),
        reply_to: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim()
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      // Clear the form after successful delivery.
      setValues({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      setStatus({
        type: 'success',
        message:
          'Thanks for reaching out! Your message has been sent successfully.'
      });

    } catch (error) {
      console.error('EmailJS send failed:', {
        status: error?.status,
        text: error?.text,
        error
      });

      const detail =
        error?.text ||
        error?.message ||
        'Unknown EmailJS error';

      setStatus({
        type: 'error',
        message: `Email could not be sent: ${detail}`
      });

    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      className="content-section contact-section"
      id="contact"
    >
      <SectionTitle
        eyebrow="LET'S CONNECT"
        title="Have an idea?"
        accent="Let's talk."
      />

      <div className="contact-card contact-card-form">

        <div className="contact-copy">
          <span className="availability">
            <i /> OPEN TO OPPORTUNITIES
          </span>

          <h3>
            Let's build something <em>meaningful.</em>
          </h3>

          <p>
            I'm open to internship opportunities, collaborations
            and conversations about technology.
          </p>

          <div className="contact-detail">
            <span>
              <MapPin aria-hidden="true" /> India
            </span>

            <small>
              Send a message using the form and I'll get back to you.
            </small>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={submitForm}
        >
          <div className="contact-field-row">

            <label>
              Name

              <input
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                value={values.name}
                onChange={updateField}
                maxLength={100}
                required
              />
            </label>

            <label>
              Email

              <input
                name="email"
                type="email"
                placeholder="Your email"
                autoComplete="email"
                value={values.email}
                onChange={updateField}
                maxLength={254}
                required
              />
            </label>

          </div>

          <label>
            Subject

            <input
              name="subject"
              type="text"
              placeholder="What is this about?"
              value={values.subject}
              onChange={updateField}
              maxLength={150}
              required
            />
          </label>

          <label>
            Message

            <textarea
              name="message"
              rows="5"
              minLength="10"
              maxLength="5000"
              placeholder="Write your message here..."
              value={values.message}
              onChange={updateField}
              required
            />
          </label>

          <button
            className="btn-primary"
            type="submit"
            disabled={isSubmitting}
          >
            <Send size={17} aria-hidden="true" />

            {isSubmitting
              ? 'Sending...'
              : 'Send message'}
          </button>

          {status && (
            <p
              className={`form-status form-status-${status.type}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}
