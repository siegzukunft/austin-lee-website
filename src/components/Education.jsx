import './Section.css'

export default function Education() {
  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>
      <ul className="card-list">
        <li className="card">
          <h3 className="card-title">The Woodlands High School</h3>
          <p className="card-meta">The Woodlands, TX · Grades 9–12</p>
          <p className="card-desc">
            GPA 5.0769 · Rank 54/1088 · Science National Honor Society (12), Math National Honor Society (11)
          </p>
          <p className="card-desc" style={{ marginTop: '0.75rem' }}>
            <strong>SAT:</strong> 1500 (EBRW 770, Math 730)
          </p>
          <p className="card-desc">
            <strong>AP:</strong> English Language & Composition 5, Physics 1 5, US History 5, Research 5, Environmental Science 4, World History 4, Human Geography 4
          </p>
        </li>
        <li className="card">
          <h3 className="card-title">The Texas Debate Collective</h3>
          <p className="card-meta">San Marcos, TX · July 2024, 2025</p>
          <p className="card-desc">
            Studied philosophical foundations of argumentation through intensive casework; ethical frameworks from Kantian deontology to Nietzschean perspectivism; political literature (Rawls, Foucault, Arendt). Strengthened synthesis of abstract theory with practical reasoning. Offered instructor role at TDC’s summer LD institute (June 2025); TDC is a 501(c)(3) providing $130,000+ in need-based debate scholarships annually.
          </p>
        </li>
        <li className="card">
          <h3 className="card-title">Brown University Summer Program</h3>
          <p className="card-meta">AI Ethics and Research · July 2023</p>
          <p className="card-desc">
            Intensive AI ethics and research course on the ethical implications of artificial intelligence in modern society.
          </p>
        </li>
      </ul>
    </section>
  )
}
