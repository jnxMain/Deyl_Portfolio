import { useState } from 'react';
import './App.css';

const projects = [
  {
    title: 'Certificate of Recognition',
    category: 'Certificate',
    tags: ['Certificate', 'School Layout'],
    description: 'A batch of Certificates of Recognition awarded by Passi City College – School of Teacher Education (SOTE) to Cooperating Teachers in Passi City, Iloilo.',
    src: '/layouts/BEED Certificate of Appreciation.pdf',
    type: 'pdf',
    accent: '#8bb7ff',
  },
  {
    title: '10Q',
    category: 'Flyer',
    tags: ['Flyer', 'Business Layout'],
    description: 'A promotional flyer and announcement for 10Q Water Refilling Station in Brgy. Balabago, Jaro, Iloilo City.',
    src: '/layouts/10Q.pdf',
    type: 'pdf',
    accent: '#c0a9ff',
  },
  {
    title: 'Certificate of Appearance',
    category: 'Certificate',
    tags: ['Certificate', 'School Layout'],
    description: 'A blank Certificate of Appearance template for a Women’s Month Symposium issued by Passi City College in Passi City, Iloilo.',
    src: '/layouts/appearance .pdf',
    type: 'pdf',
    accent: '#79cbe8',
  },
  {
    title: 'Certificate of Completion',
    category: 'Certificate',
    tags: ['Certificate', 'Graphic Design', 'School Layout'],
    description: 'A Certificate of Completion awarded to a student teacher for finishing the required 400-hour Teaching Internship at Passi 1 Central School in Passi City, Iloilo.',
    src: '/layouts/organizationallllll.pdf',
    type: 'pdf',
    accent: '#f3a7bd',
  },
  {
    title: 'GAD | August Publication',
    category: 'Publication',
    tags: ['Publication', 'Graphic Design', 'GAD', 'School Layout'],
    description: 'An August 2025 Gender and Development (GAD) brochure by Passi City College in Passi City, Iloilo. “Women and the Arts,” inspired by UNESCO themes, explores women in Philippine art, the preservation of intangible cultural heritage, art’s role in gender equality, and five notable Filipina visual artists.',
    year: '2025',
    src: '/layouts/Copy of AUGUST.pdf',
    type: 'pdf',
    accent: '#c0a9ff',
  },
  {
    title: 'GAD | February Publication',
    category: 'Publication',
    tags: ['Publication', 'Graphic Design', 'GAD', 'School Layout'],
    description: 'A February 2024 Gender and Development (GAD) brochure by Passi City College in Passi City, Iloilo. It explains Republic Act No. 11313, the Safe Spaces Act (“Bawal Bastos Law”), including its scope, examples of gender-based sexual harassment and covered public spaces, practical do’s and don’ts, and how victims can take action.',
    year: '2024',
    src: '/layouts/Copy of Feb.pdf',
    type: 'pdf',
    accent: '#79cbe8',
  },
  {
    title: '18-Day Campaign to End Violence Against Women',
    category: 'Campaign',
    tags: ['GAD', 'Campaign', 'Programme', 'Graphic Design', 'School Layout'],
    description: 'The event programme for a Passi City College symposium on November 26, 2026, at Passi City Arena. Held as part of the 18-Day Campaign to End Violence Against Women, the event focused on cyberbullying, online threats, and digital safety for students.',
    year: '2026',
    src: '/layouts/Copy of GAD 2026.pdf',
    type: 'pdf',
    accent: '#8bb7ff',
  },
  {
    title: 'Certificate of Completion',
    category: 'Certificate',
    tags: ['Certificate', 'Graphic Design', 'School Layout'],
    description: 'A Certificate of Completion awarded to a student teacher for finishing the required 400-hour Teaching Internship at Madison Scholastic Academy Incorporated in Passi City, Iloilo.',
    src: '/layouts/Dale.pdf',
    type: 'pdf',
    accent: '#f3a7bd',
  },
  {
    title: 'National Women’s Month',
    category: 'Pubmat',
    tags: ['Pubmat', 'Poster', 'Graphic Design', 'GAD', 'School Layout'],
    description: 'A promotional event poster and social media graphic from Passi City College (City of Passi, Iloilo) for the 2026 National Women’s Month Celebration.',
    year: '2026',
    src: '/layouts/e2 eon.png',
    type: 'image',
    accent: '#f3a7bd',
  },
  {
    title: '18-Day Campaign to End VAW | November 2025 Poster & Programme',
    category: 'Poster',
    tags: ['Poster', 'Programme', 'Graphic Design', 'GAD', 'School Layout'],
    description: 'A promotional poster and morning programme for a Passi City College event held on November 28, 2025, in the Conference Room, observing the 18-Day Campaign to End Violence Against Women (VAW).',
    year: '2025',
    src: '/layouts/GAD 2025.pdf',
    type: 'pdf',
    accent: '#91aaf5',
  },
  {
    title: 'National Women’s Month Celebration | March 2026 Poster & Programme',
    category: 'Poster',
    tags: ['Poster', 'Programme', 'Graphic Design', 'GAD', 'School Layout'],
    description: 'A promotional poster and event programme from Passi City College (City of Passi, Iloilo) for the 2026 National Women’s Month Celebration, held on March 27, 2026.',
    year: '2026',
    src: '/layouts/GAD 2026.pdf',
    type: 'pdf',
    accent: '#8bb7ff',
  },
  {
    title: 'Congratulations Pubmat',
    category: 'Pubmat',
    tags: ['Pubmat', 'Social Media Graphic', 'Graphic Design', 'School Layout'],
    description: 'A congratulatory graphic.',
    src: '/layouts/nikowl.pdf',
    type: 'pdf',
    accent: '#84c7db',
  },
];

function Star({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 2.5c1.7 9.2 5.8 13.3 15 15-9.2 1.7-13.3 5.8-15 15-1.7-9.2-5.8-13.3-15-15 9.2-1.7 13.3-5.8 15-15Z" />
    </svg>
  );
}

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>;
}

function App() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const filters = ['All', 'Certificate', 'Flyer', 'Publication', 'Campaign', 'Poster', 'Pubmat'];
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Deyl portfolio home">
          <img className="brand-mark" src="/assets/brand-mark.png" alt="" />
          <span>DEYL</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="mailto:hello@deyl.design">Say hello</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Visual designer · Illustrator</p>
            <h1 id="hero-title">Making ideas<br /><em>look</em> lovely.</h1>
            <p className="hero-intro">A dreamy collection of publication materials, brand identities and thoughtful visual stories.</p>
            <a className="text-link" href="#work">Explore selected work <Arrow /></a>
          </div>

          <div className="hero-art" aria-label="Whimsical blue abstract artwork">
            <div className="art-window">
              <div className="whimsical-sky" aria-hidden="true">
                <span className="cloud cloud-one" />
                <span className="cloud cloud-two" />
                <span className="cloud cloud-three" />
                <span className="bunny bunny-one"><i /><b /></span>
                <span className="bunny bunny-two"><i /><b /></span>
                <span className="bunny bunny-three"><i /><b /></span>
                <span className="moon-star star-a">✦</span>
                <span className="moon-star star-b">✦</span>
                <span className="moon-star star-c">✦</span>
                <span className="moon-star star-d">✦</span>
                {Array.from({ length: 18 }).map((_, index) => <span key={index} className={`speck speck-${index + 1}`} />)}
              </div>
              <div className="art-label"><span>Featured mood</span><b>01 / 06</b></div>
            </div>
            <Star className="spark spark-one" />
            <Star className="spark spark-two" />
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Selected work</p>
              <h2 id="work-title">Things I've made</h2>
            </div>
            <div className="filters" aria-label="Filter projects">
              {filters.map((item) => (
                <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <button className="project-card" key={project.src} onClick={() => setSelected(project)} style={{ '--accent': project.accent }}>
                <div className="project-preview">
                  {project.type === 'image' ? (
                    <img src={project.src} alt={`${project.title} project preview`} />
                  ) : (
                    <iframe src={`${project.src}#page=1&view=FitH&toolbar=0&navpanes=0&scrollbar=0`} title={`${project.title} preview`} />
                  )}
                  <span className="preview-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="open-project"><Arrow /></span>
                </div>
                <div className="project-meta">
                  <div><h3>{project.title}</h3><p>{project.tags.join(' · ')}</p></div>
                  {project.year && <span>{project.year}</span>}
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-orbit">
            <span className="orbit-ring ring-one" />
            <span className="orbit-ring ring-two" />
            <Star className="about-star" />
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span /> About the designer</p>
            <h2>Playful by nature,<br />intentional by design.</h2>
            <p>I create visual identities and publication materials that balance clarity, curiosity and a little bit of magic.</p>
            <a className="text-link" href="mailto:hello@deyl.design">Let’s work together <Arrow /></a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top"><img className="brand-mark" src="/assets/brand-mark.png" alt="" /><span>DEYL</span></a>
        <p>Designed with a curious heart.</p>
        <a href="mailto:hello@deyl.design">hello@deyl.design</a>
      </footer>

      {selected && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={`${selected.title} project preview`} onClick={() => setSelected(null)}>
          <button className="modal-close" aria-label="Close project" onClick={() => setSelected(null)}>×</button>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <div className="project-details">
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
              <ul aria-label="Project categories">
                {selected.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
            {selected.type === 'image' ? <img src={selected.src} alt={selected.title} /> : <iframe src={`${selected.src}#view=FitH&toolbar=0&navpanes=0`} title={selected.title} />}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
