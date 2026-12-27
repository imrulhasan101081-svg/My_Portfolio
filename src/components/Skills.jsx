import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillsData = [
    { cat: "Languages & Core", items: ["Python", "JavaScript (ES6+)", "Java", "SQL"] },
    { cat: "Full-Stack & Systems", items: ["React & Vite", "Node.js & Express.js", "MongoDB & REST APIs", "Framer Motion & Lenis"] },
    { cat: "AI & Machine Learning", items: ["PyTorch · CNNs & Transformers", "BiGRUs & Graph Attention (GAT)", "Federated & Continual Learning", "LLM Workflows & AI Consulting"] },
    { cat: "Leadership & Strategy", items: ["AI Adoption & Advisory", "Team & Budget Management", "Cross-Functional Execution"] },
    { cat: "Design & Brand Systems", items: ["Editorial UI & UX Architecture", "Brand Identity & Positioning", "Visual Systems & Prototyping"] },
    { cat: "Languages", items: ["Bangla — Native", "English — Advanced", "Hindi — Conversational"] }
  ];

  return (
    <section id="skills" className="skills-sec">
      <motion.h2 
        className="section-heading text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="serif">Capability</span>
      </motion.h2>

      <div className="skills-wrap">
        {skillsData.map((group, i) => (
          <motion.div 
            className="skill-cell" 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="skill-cat">{group.cat}</h3>
            <ul className="skill-list">
              {group.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
