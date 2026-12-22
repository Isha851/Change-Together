import React, { useEffect, useState } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Menu, X, Heart, Sprout, GraduationCap, Stethoscope, Users, Instagram, Linkedin, Facebook, Mail, MapPin, MoveUpRight, Quote, ArrowUp } from 'lucide-react';

const campaigns = [
  { tag: 'Education', title: 'A brighter start for every child', desc: 'Learning spaces, school supplies and patient mentorship that help young people find their path.', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=85', raised: '$18,400', goal: '$25,000' },
  { tag: 'Healthcare', title: 'Care that reaches further', desc: 'Taking essential health checks, trusted guidance and everyday care closer to local communities.', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85', raised: '$12,750', goal: '$20,000' },
  { tag: 'Community', title: 'Stronger, together', desc: 'Backing local people with practical resources and the confidence to lead lasting change.', image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1100&q=85', raised: '$9,200', goal: '$15,000' }
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

function ScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const elements = [...document.querySelectorAll('main section, .about-feature, .campaigns-feature, .campaign-card, .timeline > div, .values-grid > div')];
    elements.forEach((element, index) => {
      element.classList.remove('is-visible');
      element.classList.add('reveal');
      if (element.matches('.campaign-card, .timeline > div, .values-grid > div')) {
        const siblings = [...element.parentElement.children];
        element.style.setProperty('--reveal-delay', `${(siblings.indexOf(element) % 4) * 110}ms`);
      } else {
        element.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 70}ms`);
      }
    });
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -45px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return visible ? <button className="back-to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={19}/></button> : null;
}

function VolunteerSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', interest: '', message: '' });
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => { event.preventDefault(); setSubmitted(true); };
  return <section className="volunteer-section" id="volunteer">
    <div className="volunteer-copy"><Eyebrow>Be part of the change</Eyebrow><h2>Bring your time.<br/><em>Bring your heart.</em></h2><p>Whether you can offer a few hours or a fresh idea, there is a place for you in our community. Tell us a little about yourself.</p><div className="volunteer-note"><Heart size={18}/><span>Every helping hand makes a difference.</span></div></div>
    <div className="volunteer-form-wrap">{submitted ? <div className="form-success"><span className="success-mark"><Heart size={22}/></span><h3>Thank you for reaching out.</h3><p>Your interest means a lot to us. This demo form has been submitted successfully.</p><button type="button" className="btn btn-dark" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', interest: '', message: '' }); }}>Send another response <ArrowUpRight size={16}/></button></div> : <form className="volunteer-form" onSubmit={submit}>
      <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required /></label>
      <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
      <label>I'm interested in<select name="interest" value={form.interest} onChange={update} required><option value="">Choose an area</option><option>Volunteering</option><option>Education</option><option>Healthcare</option><option>Community projects</option><option>Partnerships</option></select></label>
      <label>A little about you<textarea name="message" value={form.message} onChange={update} placeholder="Share what brings you here..." rows="4" required /></label>
      <button className="btn btn-dark" type="submit">Send my interest <ArrowUpRight size={17}/></button>
    </form>}</div>
  </section>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="header">
    <div className="nav-wrap">
      <Link to="/" className="brand" onClick={close}><span className="brand-mark"><Sprout size={21}/></span><span>change<span className="brand-light">together</span></span></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/about" onClick={close}>Our story</NavLink>
        <NavLink to="/campaigns" onClick={close}>Campaigns</NavLink>
        <a href="/#impact" onClick={close}>Our impact</a>
        <Link className="nav-donate" to="/campaigns" onClick={close}>Make a difference <ArrowUpRight size={15}/></Link>
      </nav>
    </div>
  </header>;
}

function Eyebrow({ children }) { return <div className="eyebrow"><span></span>{children}</div>; }

function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Sprout size={21}/></span><span>change<span className="brand-light">together</span></span></Link><p>Small actions. Shared hope.<br/>A future shaped together.</p></div>
      <div className="footer-links"><div><b>Explore</b><Link to="/about">Our story</Link><Link to="/campaigns">Campaigns</Link><a href="/#impact">Our impact</a></div><div><b>Get involved</b><Link to="/campaigns">Support a campaign</Link><a href="mailto:hello@changetogether.org">Partner with us</a><a href="mailto:hello@changetogether.org">Volunteer</a></div></div>
      <div className="footer-note"><span className="footer-note-icon"><Heart size={18}/></span><h3>Change starts<br/>with all of us.</h3><a href="mailto:hello@changetogether.org">Say hello <ArrowUpRight size={15}/></a></div>
    </div>
    <div className="footer-bottom"><span>© 2026 Change Together. Made with care.</span><div className="socials"><a aria-label="Instagram" href="#"><Instagram size={16}/></a><a aria-label="LinkedIn" href="#"><Linkedin size={16}/></a><a aria-label="Facebook" href="#"><Facebook size={16}/></a></div><span>Privacy · Terms</span></div>
  </footer>;
}

function ImpactStrip() {
  return <section className="impact-strip" id="impact">
    <div className="impact-heading"><Eyebrow>Progress, made possible</Eyebrow><h2>Real people.<br/><em>Real momentum.</em></h2></div>
    <div className="stat-grid">
      <div className="stat"><strong>$4.2<span>M</span></strong><span>funds put to work</span></div>
      <div className="stat"><strong>10<span>k</span></strong><span>lives supported</span></div>
      <div className="stat"><strong>137</strong><span>community projects</span></div>
      <div className="stat"><strong>312<span>+</span></strong><span>active volunteers</span></div>
    </div>
    <p className="impact-foot">Every number represents a person, a possibility, and a community moving forward.</p>
  </section>;
}

function CampaignCard({ item, index }) {
  return <article className="campaign-card">
    <Link to="/campaigns" className="campaign-image"><img src={item.image} alt={item.title}/><span className="image-arrow"><ArrowUpRight size={19}/></span></Link>
    <div className="campaign-meta"><span>{item.tag}</span><span>0{index + 1} / 03</span></div>
    <h3><Link to="/campaigns">{item.title}</Link></h3>
    <p>{item.desc}</p>
    <div className="progress"><span style={{width: `${[74, 63, 61][index]}%`}}></span></div>
    <div className="raised"><b>{item.raised} <small>raised</small></b><span>Goal {item.goal}</span></div>
  </article>;
}

function CampaignSection({ compact = false }) {
  return <section className="section campaigns-section">
    <div className="section-head"><div><Eyebrow>Where your support goes</Eyebrow><h2>Good things are<br/><em>growing here.</em></h2></div><Link to="/campaigns" className="text-link">Explore all campaigns <ArrowUpRight size={17}/></Link></div>
    <div className="campaign-grid">{campaigns.slice(0, compact ? 3 : 3).map((item, i) => <CampaignCard key={item.title} item={item} index={i}/>)}</div>
  </section>;
}

function Home() {
  return <>
    <main>
      <section className="hero">
        <div className="hero-copy"><Eyebrow>A little good goes a long way</Eyebrow><h1>Dedicated to<br/><em>moving life forward.</em></h1><p>We bring people and practical support together to create brighter opportunities for children, families and communities.</p><div className="hero-actions"><Link to="/campaigns" className="btn btn-dark">See what we're doing <ArrowUpRight size={17}/></Link><a href="#our-approach" className="btn btn-quiet">Get to know us <ArrowRight size={16}/></a></div><div className="hero-trust"><div className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>+</i></div><span><b>People-powered change</b><br/>Built with communities, not for them.</span></div></div>
        <div className="hero-visual"><img className="hero-photo" src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=90" alt="Children smiling together outdoors"/><div className="hero-photo-caption"><span className="caption-dot"></span><span>Hope looks good<br/>on everyone.</span><ArrowUpRight size={19}/></div><div className="hero-stamp"><span>TOGETHER</span><Heart size={21} fill="currentColor"/><span>WE GROW</span></div></div>
        <div className="hero-side-note">01 — PEOPLE FIRST, ALWAYS</div>
      </section>
      <section className="intro-band" id="our-approach"><div className="intro-mark"><Sprout size={27}/></div><p>We believe a better future isn't something we wait for. <b>It's something we build — side by side.</b></p><span className="intro-number">01 / 03</span></section>
      <ImpactStrip/>
      <section className="approach section"><div className="approach-image"><img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=85" alt="Volunteers working together"/><div className="image-note">Good work<br/>is shared work.</div></div><div className="approach-copy"><Eyebrow>Our approach</Eyebrow><h2>Change is a team<br/><em>effort.</em></h2><p>Lasting progress happens when local knowledge meets the right resources. We listen first, work alongside community leaders and focus on the things that make everyday life better.</p><div className="approach-points"><div><span><GraduationCap size={20}/></span><div><b>Open doors</b><small>More access to learning and opportunity.</small></div></div><div><span><Stethoscope size={20}/></span><div><b>Bring care closer</b><small>Practical health support where it matters.</small></div></div><div><span><Users size={20}/></span><div><b>Grow together</b><small>Stronger communities, led by local voices.</small></div></div></div><Link to="/about" className="text-link">More about our approach <ArrowUpRight size={17}/></Link></div></section>
      <CampaignSection/>
      <section className="quote-band"><Quote size={27}/><p>“The best kind of change is the kind that keeps growing long after the first step.”</p><span>— THE CHANGE TOGETHER BELIEF</span><div className="quote-decoration">✳</div></section>
      <section className="cta-band"><div><Eyebrow>Your next step matters</Eyebrow><h2>There's room for<br/><em>everyone here.</em></h2></div><Link to="/campaigns" className="btn btn-light">Find your way to help <ArrowUpRight size={17}/></Link></section>
    </main>
    <Footer/>
  </>;
}

function PageIntro({ label, title, italic, description }) {
  return <section className="page-intro"><Eyebrow>{label}</Eyebrow><h1>{title}<br/><em>{italic}</em></h1><p>{description}</p></section>;
}

function About() {
  return <><main className="inner-page">
    <PageIntro label="A little about us" title="People at the heart." italic="Progress in motion." description="Change Together is built on a simple idea: when people have the support and space to shape their own future, good things follow."/>
    <div className="about-feature"><img src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1500&q=85" alt="Community volunteers joining hands"/><div><span>OUR WHY / 01</span><h2>Make possibility<br/>feel <em>closer.</em></h2></div></div>
    <section className="about-story section"><div><Eyebrow>Our story</Eyebrow><h2>Start with listening.<br/><em>Then get to work.</em></h2></div><div><p className="large-copy">We started with a belief that opportunity should not depend on where you were born or what you have.</p><p>Our work connects community-led ideas with the people, partnerships and resources that can help them grow. We don't arrive with every answer. We build trust, listen carefully and work on solutions that make sense locally.</p><p>From learning and health to community-led projects, our focus stays the same: practical progress that people can feel in their everyday lives.</p></div></section>
    <section className="values-section"><Eyebrow>What guides us</Eyebrow><h2>Good intentions.<br/><em>Thoughtful action.</em></h2><div className="values-grid"><div><span>01</span><h3>People first</h3><p>We listen to the people closest to the challenge and respect the knowledge they bring.</p></div><div><span>02</span><h3>Make it practical</h3><p>We turn big hopes into clear, useful steps that can make a difference now.</p></div><div><span>03</span><h3>Stay in it together</h3><p>We build relationships for the long run and believe progress is shared.</p></div></div></section>
    <section className="timeline-section"><Eyebrow>Our journey</Eyebrow><h2>Small steps.<br/><em>Meaningful shifts.</em></h2><div className="timeline"><div><b>2017</b><span></span><h3>A shared idea</h3><p>A small group comes together around a simple belief in community-led change.</p></div><div><b>2020</b><span></span><h3>Reaching further</h3><p>Local partnerships help bring more support to the people who need it.</p></div><div><b>2023</b><span></span><h3>Growing the work</h3><p>Education, health and community initiatives begin reaching more places.</p></div><div><b>Today</b><span></span><h3>Still moving forward</h3><p>More people join in, bringing new ideas and energy to the work.</p></div></div></section>
  </main><Footer/></>;
}

function Campaigns() {
  return <><main className="inner-page">
    <PageIntro label="The work in action" title="A few ways to" italic="make a difference." description="Every campaign starts with a real need and a community ready to move forward. Find the cause that speaks to you."/>
    <div className="campaigns-feature"><img src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1500&q=85" alt="Children learning together"/><div><span>FEATURED INITIATIVE</span><h2>Give every child<br/>a fair <em>start.</em></h2><p>Help make learning resources and safe spaces more accessible.</p><a href="mailto:hello@changetogether.org" className="btn btn-light">Support this work <ArrowUpRight size={17}/></a></div></div>
    <section className="section all-campaigns"><div className="section-head"><div><Eyebrow>Choose where to begin</Eyebrow><h2>Good work, in<br/><em>many forms.</em></h2></div><span className="campaign-count">03 CAMPAIGNS</span></div><div className="campaign-grid">{campaigns.map((item, i) => <CampaignCard key={item.title} item={item} index={i}/>)}</div></section>
    <section className="campaign-bottom"><div><Eyebrow>Have another idea?</Eyebrow><h2>Let's make<br/><em>it happen.</em></h2></div><p>Whether you want to volunteer, partner with us or share an idea, we'd love to hear from you.</p><a className="btn btn-dark" href="#volunteer">Get involved <ArrowUpRight size={17}/></a></section>
    <VolunteerSection/>
  </main><Footer/></>;
}

export default function App() {
  return <><ScrollToTop/><Header/><ScrollReveal/><BackToTop/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/campaigns" element={<Campaigns/>}/></Routes></>;
}
