import './Section.css'
import './Skills.css'

export default function Skills() {
  const skills = [
    { label: 'Research & Analysis', items: 'Qualitative & quantitative research design, mixed-methods data collection, thematic analysis, critical literature review' },
    { label: 'Academic Writing', items: 'Advanced argumentative writing, thesis development, synthesis of complex ideas, academic citation mastery' },
    { label: 'Debate & Communication', items: 'Public speaking, structured argumentation, cross-examination, leadership in debate settings' },
    { label: 'Philosophical & Legal Reasoning', items: 'Application of critical theory, ethical frameworks, pre-law conceptual knowledge' },
    { label: 'Cultural Competence', items: 'Multicultural awareness, cultural intelligence, intercultural communication, social justice advocacy' },
    { label: 'Languages', items: 'English (fluent), Korean (fluent), German (proficient)' },
  ]

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((s) => (
          <div key={s.label} className="skill-card">
            <h3 className="skill-label">{s.label}</h3>
            <p className="skill-items">{s.items}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
