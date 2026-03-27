import React, { useState } from 'react';
import { ChevronRight, MapPin, Phone, Mail, Award, ShieldCheck, Rss, Cog, Sun, Leaf, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formspree.io/f/mojpvowj", {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        const result = await response.json();
        console.error('Formspree error:', result);
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };
  return (
    <div className="app">
      {/* Navigation */}
      <nav style={{ padding: '1.5rem 0', position: 'absolute', width: '100%', zIndex: 10 }}>
        <div className="premium-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img
              src="/Logo for Advent Dairy Farms.jpg"
              alt="Advent Dairy Logo"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'Outfit', lineHeight: 1 }}>ADVENT DAIRY FARMS</span>
              <span style={{ fontSize: '0.65rem', fontWeight: 600, color: '#004225', letterSpacing: '0.5px' }}>MILKING THE BEST MOMENTS</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '2rem', fontWeight: 500 }}>
            <a href="#about" style={{ textDecoration: 'none', color: '#1a1a1a' }}>About</a>
            <a href="#tech" style={{ textDecoration: 'none', color: '#1a1a1a' }}>Technology</a>
            <a href="#market" style={{ textDecoration: 'none', color: '#1a1a1a' }}>Market</a>
            <a href="https://cal.com/noel-regis/30min" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '0.6rem 1.5rem', marginTop: '-10px' }}>Get in Touch</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', paddingTop: '160px', background: '#fdfcf0' }}>
        <div className="premium-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
          >
            <span className="accent-text">Pioneering B2B Dairy in India</span>
            <h1 className="hero-text">Purity Guaranteed by <span style={{ color: '#004225' }}>Technology</span></h1>
            <p style={{ fontSize: '1.2rem', color: '#444', marginBottom: '2.5rem', maxWidth: '500px' }}>
              We are Advent Dairy Farms. Revolutionizing milk procurement and transportation with IoT-driven farming and a focus on unadulterated quality.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#tech" className="btn-primary">Explore Technology <ChevronRight size={20} /></a>
              <a href="https://www.imarcgroup.com/dairy-industry-west-bengal" target="_blank" rel="noopener noreferrer" style={{ padding: '1rem 2rem', border: '2px solid #004225', color: '#004225', borderRadius: '50px', fontWeight: 600, textDecoration: 'none' }}>Market Growth</a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{ position: 'relative' }}
          >
            <img
              src="./hero_farm.png"
              alt="Advent Dairy Farm"
              style={{ width: '100%', borderRadius: '32px', boxShadow: '0 30px 60px rgba(0,0,0,0.15)', transform: 'rotate(2deg)' }}
            />
            <div style={{ position: 'absolute', bottom: '-20px', left: '-20px' }} className="glass-card">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Award color="#004225" size={32} />
                <div>
                  <div style={{ fontWeight: 700 }}>9.76% Growth</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Highest in India (WB)</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="premium-container">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="accent-text">TAM</span>
              <h3>$232.2B</h3>
              <p>Total Addressable Market in India</p>
            </div>
            <div className="stat-item">
              <span className="accent-text">SAM</span>
              <h3>$68.2B</h3>
              <p>Serviceable Addressable Market (30%)</p>
            </div>
            <div className="stat-item">
              <span className="accent-text">SOM</span>
              <h3>$3.4B</h3>
              <p>Serviceable Obtainable Market (5%)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="about" className="section-padding" style={{ background: '#f8f9fa' }}>
        <div className="premium-container" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <span className="accent-text">Our Story</span>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>From Village Roots to B2B Innovation</h2>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              Founder Noel Regis witnessed the untapped potential of Indian dairy in his village. Seeing how a single cow could sustain a family, the vision for Advent Dairy Farms was born: to scale this productivity using cutting-edge IoT and professional supply chain management.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem' }}>
              <div style={{ padding: '1rem', background: 'white', borderRadius: '16px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
                <Leaf color="#004225" />
                <div style={{ fontWeight: 600, marginTop: '0.5rem' }}>Sustainable</div>
              </div>
              <div style={{ padding: '1rem', background: 'white', borderRadius: '16px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
                <ShieldCheck color="#004225" />
                <div style={{ fontWeight: 600, marginTop: '0.5rem' }}>Trusted</div>
              </div>
            </div>
          </div>
          <div className="glass-card" style={{ padding: '3rem', backgroundColor: '#004225', color: 'white' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#FFD700' }}>Why B2B Dairy?</h3>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '1rem' }}><ChevronRight /> Constant high demand for unadulterated milk.</li>
              <li style={{ display: 'flex', gap: '1rem' }}><ChevronRight /> State government expansion in Nadia.</li>
              <li style={{ display: 'flex', gap: '1rem' }}><ChevronRight /> Luxury hotel demand (ITC Royal Bengal).</li>
              <li style={{ display: 'flex', gap: '1rem' }}><ChevronRight /> Robust subsidy support from the government.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tech Section */}
      <section id="tech" className="section-padding gradient-bg">
        <div className="premium-container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="accent-text" style={{ color: '#FFD700' }}>Smart Farming</span>
            <h2 style={{ fontSize: '3rem' }}>The IoT Edge</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass-card">
              <Rss size={40} color="#FFD700" style={{ marginBottom: '1.5rem' }} />
              <h3>Afimilk Smart Bands</h3>
              <p>Real-time health monitoring, milk yield tracking, and feed intake analysis via mobile app.</p>
            </div>
            <div className="glass-card">
              <Cog size={40} color="#FFD700" style={{ marginBottom: '1.5rem' }} />
              <h3>Automated Systems</h3>
              <p>Self-operating cattle brushers, automated taps, and sensor-based climate control foggers.</p>
            </div>
            <div className="glass-card">
              <Sun size={40} color="#FFD700" style={{ marginBottom: '1.5rem' }} />
              <h3>Renewable Energy</h3>
              <p>100% sustainable farm operations powered by renewable energy and bio-gas production.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: '#FFD700' }}>
        <div className="premium-container" style={{ maxWidth: '1100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1, color: '#004225' }}>
              Building <span style={{ color: 'white' }}>Strong Relationships</span> & Delivering Value
            </h2>
            <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#004225' }}>Our targeted marketing and sales strategy will focus on:</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
            {/* Traditional Farms - Limitations */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="glass-card"
              style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(0,0,0,0.1)', padding: '2.5rem', color: '#004225' }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'rgba(0,0,0,0.6)', textAlign: 'center' }}>Traditional Dairy Farms</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <li style={{ display: 'flex', gap: '1rem', opacity: 0.8 }}>
                  <div style={{ marginTop: '1px', fontWeight: 'bold' }}>✕</div>
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.25rem' }}>No Online Presence</strong>
                    <p style={{ fontSize: '0.95rem' }}>Reliance on local word-of-mouth with zero digital footprint or targeted marketing.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem', opacity: 0.8 }}>
                  <div style={{ marginTop: '1px', fontWeight: 'bold' }}>✕</div>
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Local Isolation</strong>
                    <p style={{ fontSize: '0.95rem' }}>Operating in a vacuum without industry networking or global exposure.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem', opacity: 0.8 }}>
                  <div style={{ marginTop: '1px', fontWeight: 'bold' }}>✕</div>
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Middleman Dependence</strong>
                    <p style={{ fontSize: '0.95rem' }}>Fragmented supply chains leading to undifferentiated products and low margins.</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* Advent Dairy Farms - The Advantage */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="glass-card"
              style={{ background: 'white', border: 'none', padding: '2.5rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: '#004225', textAlign: 'center' }}>The Advent Advantage</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ marginTop: '1px', color: '#004225', fontWeight: 'bold' }}>✓</div>
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.25rem', color: '#004225' }}>Digital-First Branding</strong>
                    <p style={{ fontSize: '0.95rem', color: '#444' }}>Targeted online advertising and content marketing to reach high-value B2B decision-makers.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ marginTop: '1px', color: '#004225', fontWeight: 'bold' }}>✓</div>
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.25rem', color: '#004225' }}>Global Networking</strong>
                    <p style={{ fontSize: '0.95rem', color: '#444' }}>Active presence in dairy conferences and trade shows to build brand authority and scale our network.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ marginTop: '1px', color: '#004225', fontWeight: 'bold' }}>✓</div>
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.25rem', color: '#004225' }}>Direct B2B Relationships</strong>
                    <p style={{ fontSize: '0.95rem', color: '#444' }}>Exceeding expectations through strong, direct-to-customer relationships and specialized sourcing solutions.</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding" style={{ backgroundColor: '#004225', color: 'white' }}>
        <div className="premium-container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div>
              <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Let's Build the Future of Dairy</h2>
              <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '2.5rem' }}>
                Whether you are a procurement partner or looking for unadulterated supply, we are ready to scale with you.
              </p>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <a href="https://www.google.com/maps/search/?api=1&query=Asansol+West+Bengal+India" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}>
                  <MapPin color="#FFD700" />
                  <span>Asansol, West Bengal, India</span>
                </a>
                <a href="tel:+917319546900" style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}>
                  <Phone color="#FFD700" />
                  <span>+91 7319546900</span>
                </a>
                <a href="mailto:ceoadvent@gmail.com" style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}>
                  <Mail color="#FFD700" />
                  <span>ceoadvent@gmail.com</span>
                </a>
              </div>
            </div>
            <div className="glass-card" style={{ background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    style={{ textAlign: 'center', color: 'white' }}
                  >
                    <CheckCircle2 size={64} color="#FFD700" style={{ marginBottom: '1.5rem', marginInline: 'auto' }} />
                    <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Message Sent!</h3>
                    <p style={{ opacity: 0.8 }}>Thank you for reaching out. Our team will get back to you shortly.</p>
                    <button 
                      onClick={() => setStatus('idle')}
                      style={{ marginTop: '2rem', background: 'transparent', border: '1px solid #FFD700', color: '#FFD700', padding: '0.75rem 1.5rem', borderRadius: '12px', cursor: 'pointer' }}
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ display: 'grid', gap: '1.5rem', width: '100%' }}
                  >
                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                      <label>Full Name</label>
                      <input name="name" type="text" style={{ padding: '1rem', borderRadius: '12px', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white' }} required disabled={status === 'submitting'} />
                    </div>
                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                      <label>Email Address</label>
                      <input name="email" type="email" style={{ padding: '1rem', borderRadius: '12px', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white' }} required disabled={status === 'submitting'} />
                    </div>
                    <div style={{ display: 'grid', gap: '0.5rem' }}>
                      <label>Message</label>
                      <textarea name="message" rows={4} style={{ padding: '1rem', borderRadius: '12px', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white' }} required disabled={status === 'submitting'}></textarea>
                    </div>
                    <button 
                      type="submit" 
                      className="btn-primary" 
                      style={{ backgroundColor: '#FFD700', color: '#004225', width: '100%', justifyContent: 'center', opacity: status === 'submitting' ? 0.7 : 1 }}
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </button>
                    {status === 'error' && (
                      <p style={{ color: '#ff5252', textAlign: 'center', marginTop: '1rem' }}>Something went wrong. Please try again.</p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 0', background: '#002e1a', color: 'white', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="premium-container" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', marginBottom: '1rem' }}>
            <img
              src="/Logo for Advent Dairy Farms.jpg"
              alt="Advent Dairy Logo"
              style={{ width: '40px', height: '40px', borderRadius: '8px' }}
            />
            <span style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Outfit' }}>ADVENT DAIRY FARMS</span>
          </div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#FFD700', letterSpacing: '2px', marginBottom: '2rem' }}>MILKING THE BEST MOMENTS</p>
          <p style={{ opacity: 0.6 }}>© 2026 Advent Dairy Farms. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
