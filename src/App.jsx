
import React, { useState } from 'react';
import {
  Menu, X, Phone, Clock3, Truck, BatteryCharging, CarFront,
  ShieldCheck, Check, Star, MapPin, ArrowUpRight, Wrench,
  Fuel, KeyRound, Settings, ClipboardList, Mail, Send
} from 'lucide-react';

const PHONE_DISPLAY = '(407) 847-2334';
const PHONE_LINK = '+14078472334';
const EMAIL = 'dellwoodtowingandservice@gmail.com';

const services = [
  {
    icon: Truck,
    title: 'Towing & Recovery',
    text: '24/7 emergency towing, accident recovery and heavy-duty box truck transportation.',
    detail: 'Available 24 hours a day'
  },
  {
    icon: Wrench,
    title: 'Auto & Diesel Repair',
    text: 'Complete mechanical repairs, diesel engine rebuilds and professional custom welding.',
    detail: 'Professional mechanical service'
  },
  {
    icon: BatteryCharging,
    title: 'Jump Starts',
    text: 'Dead battery? Our roadside team can help get your vehicle running again.',
    detail: 'Emergency roadside support'
  },
  {
    icon: KeyRound,
    title: 'Vehicle Lockouts',
    text: 'Locked your keys inside your vehicle? Contact us for roadside assistance.',
    detail: 'Fast roadside assistance'
  },
  {
    icon: Fuel,
    title: 'Fuel Delivery',
    text: 'Run out of fuel? We can help get you back on the road.',
    detail: 'Roadside fuel assistance'
  },
  {
    icon: ClipboardList,
    title: 'Impound & Rentals',
    text: 'Law enforcement impound solutions, secure vehicle storage and convenient replacement rentals.',
    detail: 'Impound and rental services'
  }
];

const navItems = [
  ['Home', 'home'],
  ['Towing & Recovery', 'towing'],
  ['Auto & Diesel Repair', 'repair'],
  ['Roadside Support', 'roadside'],
  ['Impound & Rentals', 'impound'],
  ['About Us', 'about'],
  ['Contact', 'contact']
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Dellwood Towing and Service home">
        <span className="brand-mark">DELLWOOD</span>
        <span className="brand-sub">TOWING AND SERVICE</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? 'main-nav open' : 'main-nav'}>
        {navItems.map(([label, id], index) => (
          <a
            key={id}
            className={index === 0 ? 'active' : ''}
            href={`#${id}`}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="header-call">
        <a className="header-phone" href={`tel:${PHONE_LINK}`}>
          <Phone size={19} /> {PHONE_DISPLAY}
        </a>
        <a className="button button-orange button-small" href={`tel:${PHONE_LINK}`}>
          <Phone size={16} /> Call Now
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-photo" />
      <div className="hero-shade" />

      <div className="hero-content">
        <div className="availability">
          <Clock3 size={22} /> 24/7 ROADSIDE ASSISTANCE
        </div>

        <h1>
          STRANDED?<br />
          <em>WE'RE ON OUR WAY.</em>
        </h1>

        <p>
          Reliable towing, heavy recovery and professional
          auto repair in Kissimmee, Florida.
        </p>

        <div className="hero-actions">
          <a className="button button-orange" href={`tel:${PHONE_LINK}`}>
            <Phone /> Call Now
          </a>
          <a className="button button-outline" href="#contact">
            <Truck /> Request a Tow
          </a>
        </div>
      </div>

      <div className="service-ribbon">
        <div>
          <Truck />
          <span>Emergency<br />Towing</span>
        </div>
        <div>
          <Wrench />
          <span>Diesel & Auto<br />Repair</span>
        </div>
        <div>
          <BatteryCharging />
          <span>Roadside<br />Assistance</span>
        </div>
        <div>
          <ShieldCheck />
          <span>Vehicle<br />Recovery</span>
        </div>
        <div>
          <CarFront />
          <span>Impound &<br />Rentals</span>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="towing">
      <div className="section-heading">
        <span className="eyebrow">HOW WE CAN HELP</span>
        <h2>OUR <em>SERVICES</em></h2>
        <p>
          From emergency roadside assistance to complex diesel
          engine repairs, Dellwood is equipped to handle your
          automotive needs.
        </p>
      </div>

      <div className="service-grid">
        {services.map(({ icon: Icon, title, text, detail }) => (
          <article className="service-card" key={title}>
            <div className="service-icon">
              <Icon />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <a href="#contact">
              {detail} <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Repair() {
  return (
    <section className="roadside-section" id="repair">
      <div
        className="roadside-image repair-image"
        role="img"
        aria-label="Professional automotive repair"
      />

      <div className="roadside-copy">
        <span className="eyebrow">AUTO & DIESEL REPAIR</span>

        <h2>
          EXPERT REPAIRS.<br />
          <em>DEPENDABLE RESULTS.</em>
        </h2>

        <p>
          Your vehicle deserves professional care. Our team
          provides complete mechanical solutions, specialized
          diesel engine rebuilds and custom welding services.
          From everyday repairs to heavy-duty commercial
          vehicles, we are ready to help.
        </p>

        <a className="button button-orange" href="#contact">
          <Wrench /> Request Repair
        </a>
      </div>
    </section>
  );
}

function Roadside() {
  return (
    <section className="roadside-section" id="roadside">
      <div className="roadside-copy">
        <span className="eyebrow">HELP IS JUST A CALL AWAY</span>

        <h2>
          ROAD TROUBLE?<br />
          <em>WE'RE HERE TO HELP.</em>
        </h2>

        <p>
          Whether you've got a dead battery, locked your keys
          inside your car or run out of fuel, Dellwood provides
          emergency roadside assistance to help get you moving
          again.
        </p>

        <a className="button button-orange" href={`tel:${PHONE_LINK}`}>
          <Phone /> Call {PHONE_DISPLAY}
        </a>
      </div>

      <div
        className="roadside-image roadside-photo"
        role="img"
        aria-label="Roadside vehicle assistance"
      />
    </section>
  );
}

function Impound() {
  return (
    <section className="section impound-section" id="impound">
      <div className="section-heading">
        <span className="eyebrow">ADDITIONAL SERVICES</span>
        <h2>IMPOUND & <em>RENTALS</em></h2>
        <p>
          Professional vehicle storage, impound solutions and
          convenient replacement rentals.
        </p>
      </div>

      <div className="service-grid">
        <article className="service-card">
          <div className="service-icon">
            <ShieldCheck />
          </div>
          <h3>Law Enforcement Impound</h3>
          <p>
            Dedicated impound solutions supporting law
            enforcement vehicle recovery and transportation.
          </p>
          <a href="#contact">
            Contact our team <ArrowUpRight size={16} />
          </a>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <CarFront />
          </div>
          <h3>Secure Vehicle Storage</h3>
          <p>
            Safe vehicle storage and professional handling
            when your vehicle needs to be held.
          </p>
          <a href="#contact">
            Contact our team <ArrowUpRight size={16} />
          </a>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <Truck />
          </div>
          <h3>Replacement Rentals</h3>
          <p>
            Convenient rental options to help keep you moving
            while your vehicle is unavailable.
          </p>
          <a href="#contact">
            Ask about rentals <ArrowUpRight size={16} />
          </a>
        </article>
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <section className="about-story section" id="about">
        <div className="about-story-heading">
          <span className="eyebrow">FAMILY OWNED. FAMILY RUN.</span>
          <h2>A KISSIMMEE <em>TRADITION</em> SINCE 1978.</h2>
          <p className="about-intro">
            More than a towing company. For nearly five decades,
            Dellwood has been part of the community and the families
            who call Central Florida home.
          </p>
          <div className="about-year">
            <strong>1978</strong>
            <span>Serving Central Florida</span>
          </div>
        </div>

        <div className="about-story-copy">
          <p>
            Delwood Towing and Service opened in Kissimmee in 1978,
            founded by Arthur Isaacs. Arthur opened his first shop in
            Syracuse, New York, at just 18 years old, later running a
            Mobil station there at a spot called Northern Lights —
            until the cold winters left his hands so riddled with pain
            he could no longer work. So he moved his family to Florida
            to keep doing what he loved.
          </p>

          <p>
            What he built grew into one of the largest towing companies
            in Central Florida, and Arthur was even featured on the
            cover of <em>Tow Times</em> magazine.
          </p>

          <p>
            Dellwood is one of the very first towing companies in this
            area. We've watched Kissimmee grow from a small cattle town
            on the edge of Disney's early expansion into the larger
            suburban city it is today.
          </p>

          <p>
            It's been a family business ever since. All three of
            Arthur's children worked at the shop from a very young age,
            learning the value of hard work alongside their father.
            Two of them are still running it today after losing their
            brother. Now the business is passing into the third
            generation — Arthur's five grandchildren, who are beginning
            to build their own work histories here just as their
            parents did.
          </p>

          <p>
            The automotive field has always been in the family's blood.
            Years ago Arthur towed for the amateur races up in Oswego,
            New York, where he met his wife — one of the race car
            drivers. The family has been gearheads ever since, and
            never stopped loving the automotive field.
          </p>

          <div className="about-signoff">
            <span className="about-signoff-line" />
            <strong>Family-owned, family-run, and serving Kissimmee and Central Florida since 1978.</strong>
          </div>
        </div>
      </section>

      <style>{`
        .about-photo-section {
          padding: 0 clamp(20px, 5vw, 80px) 76px;
          background: #fff;
        }
        .about-photo-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          max-width: 1240px;
          margin: 0 auto;
        }
        .about-photo-card {
          position: relative;
          overflow: hidden;
          margin: 0;
          border-radius: 12px;
          background: #f1f3f5;
          box-shadow: 0 12px 30px rgba(7, 22, 41, 0.12);
        }
        .about-photo-card img {
          display: block;
          width: 100%;
          height: 290px;
          object-fit: contain;
          object-position: center;
          background: #f1f3f5;
          filter: grayscale(100%);
          transition: filter 300ms ease;
        }
        .about-photo-card:hover img {
          filter: grayscale(35%);
        }
        .about-photo-card figcaption {
          padding: 15px 17px;
          color: #fff;
          background: #071629;
          font-weight: 700;
          letter-spacing: .02em;
        }
        .about-photo-card figcaption::before {
          content: '';
          display: inline-block;
          width: 20px;
          height: 3px;
          margin: 0 9px 4px 0;
          background: #ff7417;
        }
        @media (max-width: 760px) {
          .about-photo-grid { grid-template-columns: 1fr; gap: 16px; }
          .about-photo-card img { height: auto; max-height: 420px; object-fit: contain; }
        }
      `}</style>
      <section className="about-photo-section" aria-label="Dellwood family history photos">
        <div className="about-photo-grid">
          <figure className="about-photo-card">
            <img src="/images/about-family-legacy-1.png" alt="An older Dellwood family member sharing the workshop with a young child" loading="lazy" />
            <figcaption>A family tradition</figcaption>
          </figure>
          <figure className="about-photo-card">
            <img src="/images/about-family-legacy-2.png" alt="A young mechanic working in an automotive service shop" loading="lazy" />
            <figcaption>Built through hard work</figcaption>
          </figure>
          <figure className="about-photo-card">
            <img src="/images/about-family-legacy-3.png" alt="Two generations of the Dellwood family together in the workshop" loading="lazy" />
            <figcaption>Generations of service</figcaption>
          </figure>
          <figure className="about-photo-card">
            <img src="/images/about-family-legacy-4.png" alt=">Our family, our legacy" loading="lazy" />
            <figcaption>Generations of service</figcaption>
          </figure>
        </div>
      </section>

      <section className="section reviews-section">
        <div className="section-heading">
          <span className="eyebrow">CUSTOMER EXPERIENCES</span>
          <h2>WHAT OUR <em>CUSTOMERS SAY</em></h2>
          <p>
            Dependable service and professional care when
            it matters most.
          </p>
        </div>

        <div className="service-grid">
          <article className="service-card">
            <div className="stars">
              <Star /><Star /><Star /><Star /><Star />
            </div>
            <blockquote>
              "I was stranded on the turnpike with a blown
              tire and dead battery. Dellwood arrived in
              under 25 minutes and got me moving safely.
              Incredible service!"
            </blockquote>
            <p className="review-author">— Carlos M.</p>
          </article>

          <article className="service-card">
            <div className="stars">
              <Star /><Star /><Star /><Star /><Star />
            </div>
            <blockquote>
              "They completed a full diesel rebuild on our
              commercial box truck ahead of schedule.
              Honest pricing and outstanding mechanical
              craftsmanship."
            </blockquote>
            <p className="review-author">— David R.</p>
          </article>

          <article className="service-card">
            <div className="stars">
              <Star /><Star /><Star /><Star /><Star />
            </div>
            <blockquote>
              "Locked my keys inside the car at work.
              Their technician was friendly, extremely fast,
              and unlocked my vehicle without a scratch.
              Highly recommended!"
            </blockquote>
            <p className="review-author">— Elena S.</p>
          </article>
        </div>
      </section>
    </>
  );
}

function Areas() {
  return (
    <section className="areas-section">
      <div className="areas-icon">
        <MapPin />
      </div>

      <div>
        <span className="eyebrow">PROUD TO SERVE OUR COMMUNITY</span>
        <h2>
          KISSIMMEE, <em>FLORIDA.</em>
        </h2>
        <p>
          24/7 emergency towing and recovery.
          Mechanical shop open Monday through Saturday.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setSending(true);
    setSent(false);
    setError('');

    formData.append(
      '_subject',
      `Dellwood website enquiry - ${formData.get('service')}`
    );

    try {
      const response = await fetch('https://formspree.io/f/xqpbjplg', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      if (!response.ok) {
        throw new Error('Your message could not be sent. Please try again or call us directly.');
      }

      setSent(true);
      form.reset();
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again or call us directly.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-copy">
        <span className="eyebrow">NEED IMMEDIATE ASSISTANCE?</span>

        <h2>
          GET IN TOUCH <em>TODAY.</em>
        </h2>

        <p>
          Our dispatchers and mechanics are ready to help
          with your towing, roadside and automotive needs.
          Contact us and let's get you back on the road.
        </p>

        <a className="contact-number" href={`tel:${PHONE_LINK}`}>
          <Phone /> {PHONE_DISPLAY}
        </a>

        <p>
          <Mail size={17} />{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>

        <p>
          <MapPin size={17} /> Kissimmee, Florida
        </p>

        <p>
          <Clock3 size={17} /> Towing: Open 24/7
        </p>

        <p>
          <Wrench size={17} /> Repair shop: Monday–Saturday
        </p>
      </div>

      <form className="contact-form" onSubmit={submit}>
        <h3>Send us a message</h3>

        <label>
          Your name *
          <input
            name="name"
            required
            placeholder="Your name"
          />
        </label>

        <label>
          Email address *
          <input
            name="email"
            type="email"
            required
            placeholder="your@email.com"
          />
        </label>

        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            placeholder="(555) 000-0000"
          />
        </label>

        <label>
          Service required *
          <select
            name="service"
            defaultValue=""
            required
            style={{
              width: '100%',
              border: '1px solid #dbe3ec',
              borderRadius: '8px',
              padding: '12px 13px',
              background: '#fbfcfe',
              color: '#102033',
              font: 'inherit'
            }}
          >
            <option value="" disabled>Select a service</option>
            <option>Towing & Recovery</option>
            <option>Auto & Diesel Repair</option>
            <option>Roadside Assistance</option>
            <option>Vehicle Lockout</option>
            <option>Jump Start</option>
            <option>Fuel Delivery</option>
            <option>Impound & Rentals</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Your message *
          <textarea
            name="message"
            rows="4"
            required
            placeholder="Tell us how we can help..."
          />
        </label>

        <button
          className="button button-orange form-submit"
          type="submit"
          disabled={sending}
        >
          {sending ? 'Sending...' : 'Send Message'} <Send size={18} />
        </button>

        {sent && (
          <p className="form-note" role="status">
            Thank you! Your message has been sent. We'll be in touch soon.
          </p>
        )}
        {error && (
          <p className="form-note" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a className="brand brand-footer" href="#home">
        <span className="brand-mark">DELLWOOD</span>
        <span className="brand-sub">TOWING AND SERVICE</span>
      </a>

      <span>
        © {new Date().getFullYear()} Dellwood Towing and
        Service. All rights reserved.
      </span>

      <a href={`tel:${PHONE_LINK}`}>
        <Phone size={14} /> {PHONE_DISPLAY}
      </a>

      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Services />
        <Repair />
        <Roadside />
        <Impound />
        <About />
        <Areas />
        <Contact />
      </main>

      <Footer />

      <a className="mobile-call" href={`tel:${PHONE_LINK}`}>
        <Phone size={18} /> Call for a tow
      </a>
    </>
  );
}
