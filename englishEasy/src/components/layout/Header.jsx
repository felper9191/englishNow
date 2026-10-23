
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <Link to="/">
        <h1>EnglishEasy</h1>
      </Link>

      <nav aria-label="Navegação principal">
        <Link to="/">Início</Link>
        <Link to="/lessons">Aulas</Link>
        <Link to="/dashboard">Painel</Link>
      </nav>
    </header>
  )
}

export default Header
