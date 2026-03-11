import './Nav.css'

function scrollToSection(e, id) {
  e.preventDefault()
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Nav() {
  const links = [
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'research', label: 'Research' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <nav className="nav">
      <a href="#top" className="nav-logo" onClick={(e) => scrollToSection(e, 'top')}>AL</a>
      <ul className="nav-links">
        {links.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className="nav-link" onClick={(e) => scrollToSection(e, id)}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
