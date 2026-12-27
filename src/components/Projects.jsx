import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import './Projects.css';

const PROJECTS = [
  {
    title: "PROTEUS",
    desc: "Four-phase ML intrusion detection system for smart grid networks, combining CNNs, Transformers, BiGRUs, and Graph Attention Networks under federated learning.",
    category: "Thesis · BRAC University",
    image: "/preview-proteus.webp",
    stack: ["PyTorch", "1D-CNN", "Transformer", "BiGRU", "Graph Attention", "Federated Learning"],
    highlights: [
      "Fused 1D-CNN + temporal Transformer encoder over substation graph topology with a physics-consistency residual.",
      "Few-shot prototype-memory open-set head adapts to zero-day attacks from k=5 operator labels without catastrophic forgetting.",
      "Achieved 10/10 Proposal Defense (P1) and 8/10 Progress Defense (P2) at BRAC University CSE."
    ],
    link: "https://scholar.google.com/citations?user=lkSmAvYAAAAJ&hl=en",
    linkLabel: "View Research Profile"
  },
  {
    title: "AZO",
    desc: "Multi-venture holding company spanning agriculture, real estate, fragrance, lighting, dining, and creative studio rental. Built the full-stack platform end-to-end using the MERN stack as Head Developer.",
    category: "Partner & Head Developer",
    image: "/preview-azo.webp",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
    highlights: [
      "Architected and delivered the unified multi-venture web platform end-to-end using the MERN stack.",
      "Engineered modular brand showcases and backend workflows supporting six distinct business verticals.",
      "Partnered with leadership on digital positioning, product architecture, and operational tooling."
    ],
    link: "https://github.com/imrulhasanshowmick-glitch",
    linkLabel: "View GitHub Profile"
  },
  {
    title: "GROWMICK Agency",
    desc: "An AI-integrated consultancy helping businesses adopt intelligent automation, custom AI workflows, and modern digital systems to scale operations and growth.",
    category: "Founder · March 2026",
    image: "/preview-growmick.webp",
    stack: ["AI Consulting", "LLM Workflows", "Automation", "Full-Stack Systems"],
    highlights: [
      "Founded an AI-integrated consulting practice advising businesses on practical AI adoption and workflow automation.",
      "Designs custom AI-assisted digital systems that bridge modern web engineering with measurable operational ROI.",
      "Leads client discovery, technical architecture, and end-to-end implementation."
    ],
    link: "mailto:imrul.hasan.showmick@gmail.com?subject=GROWMICK%20Agency%20—%20AI%20Consulting%20Inquiry",
    linkLabel: "Inquire for AI Consulting"
  },
  {
    title: "Dream Smith Co-Own",
    desc: "Architected and built dreamsmithcoown.com—a bilingual (EN/বাংলা) fractional real estate co-ownership platform for Dream Smith Properties Pvt. Ltd.—and serve as AI Consultant, advising on intelligent automation, digital investor workflows, and AI-driven platform strategy.",
    category: "Platform Architect & AI Consultant",
    image: "/dreamsmith-hero.webp",
    gallery: [
      { src: "/dreamsmith-hero.webp", caption: "Landing Experience" },
      { src: "/dreamsmith-simulator.webp", caption: "Multi-Currency Equity Simulator" },
      { src: "/dreamsmith-chihno.webp", caption: "Chihno Investment Details" }
    ],
    stack: ["Web Architecture", "PropTech", "AI Consulting", "Bilingual EN/বাংলা", "Equity Simulator"],
    highlights: [
      "Built dreamsmithcoown.com for Dream Smith Properties Pvt. Ltd. to launch their fractional real estate co-ownership model.",
      "Engineered an interactive multi-currency Equity Allocation Simulator (BDT/USD/GBP/AED), live unit reservation tracking, and Azo Cares transparency ledger.",
      "Serves as AI Consultant guiding intelligent automation, investor verification workflows, and AI-enabled platform roadmap."
    ],
    link: "https://www.dreamsmithcoown.com",
    linkLabel: "Visit dreamsmithcoown.com"
  }
];

const Projects = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 250, mass: 0.5 };
  const floatX = useSpring(mouseX, springConfig);
  const floatY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX + 20);
    mouseY.set(e.clientY - 120);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      if (window.lenisInstance) window.lenisInstance.stop();
    } else if (window.lenisInstance) {
      window.lenisInstance.start();
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (window.lenisInstance) window.lenisInstance.start();
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="projects-sec" onMouseMove={handleMouseMove}>
      <motion.h2
        className="section-heading text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        Selected <span className="serif">Ventures</span>
      </motion.h2>

      <div className="proj-list">
        {PROJECTS.map((proj, i) => (
          <motion.button
            type="button"
            className="proj-row"
            key={proj.title}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => setSelectedProject(proj)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="proj-meta-col">
              <div className="proj-cat">{proj.category}</div>
              <div className="proj-stack-row">
                {proj.stack.slice(0, 3).map((tag) => (
                  <span className="proj-stack-pill" key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="proj-title-col">
              <h3 className="proj-title-lux">{proj.title}</h3>
              <span className="proj-inspect-cue">
                Case Study <ArrowUpRight size={15} />
              </span>
            </div>

            <p className="proj-desc-lux">{proj.desc}</p>
          </motion.button>
        ))}
      </div>

      {/* Floating Project Preview Card */}
      <motion.div
        className="floating-preview-card"
        style={{
          x: floatX,
          y: floatY,
          scale: hoveredIdx !== null && !selectedProject ? 1 : 0,
          opacity: hoveredIdx !== null && !selectedProject ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="preview-inner">
          {PROJECTS.map((proj, i) => (
            <img
              key={proj.title}
              src={proj.image}
              alt={proj.title}
              className={`preview-img ${hoveredIdx === i ? 'active' : ''}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="proj-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="proj-modal-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="proj-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="proj-modal-close"
                aria-label="Close case study"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} />
              </button>

              <div className="proj-modal-grid">
                <div className="proj-modal-visual-col">
                  <div className="proj-modal-visual">
                    <img src={selectedProject.image} alt={selectedProject.title} />
                  </div>
                  {selectedProject.gallery && (
                    <div className="proj-modal-gallery">
                      {selectedProject.gallery.map((shot) => (
                        <div className="proj-gallery-thumb" key={shot.src}>
                          <img src={shot.src} alt={shot.caption} />
                          <span>{shot.caption}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="proj-modal-body">
                  <span className="proj-cat">{selectedProject.category}</span>
                  <h3 id="proj-modal-title" className="proj-modal-title">
                    {selectedProject.title}
                  </h3>
                  <p className="proj-modal-desc">{selectedProject.desc}</p>

                  <div className="proj-modal-section">
                    <h4>Key Contributions &amp; Impact</h4>
                    <ul>
                      {selectedProject.highlights.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="proj-modal-tags">
                    {selectedProject.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="proj-modal-actions">
                    <a
                      href={selectedProject.link}
                      target={selectedProject.link.startsWith('http') ? '_blank' : undefined}
                      rel={selectedProject.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="lux-btn"
                    >
                      {selectedProject.linkLabel} ↗
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
