
import { Link } from 'react-router-dom'
import './Home.css'

const categories = [
  {
    id: 'grammar',
    number: '01',
    title: 'Gramática',
    description:
      'Entenda as regras do inglês e aprenda a construir frases com confiança.',
    level: 'Todos os níveis',
  },
  {
    id: 'vocabulary',
    number: '02',
    title: 'Vocabulário',
    description:
      'Amplie seu repertório de palavras e expressões para diferentes contextos.',
    level: 'Todos os níveis',
  },
  {
    id: 'daily-life',
    number: '03',
    title: 'Situações do dia a dia',
    description:
      'Pratique como se comunicar em viagens, no trabalho e nas conversas cotidianas.',
    level: 'Aprendizado prático',
  },
]

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <span className="hero-label">
          SEU CAMINHO PARA A FLUÊNCIA
        </span>

        <h1>
          Seu inglês.
          <br />
          Seu ritmo.
          <br />
          <span>Seu próximo passo.</span>
        </h1>

        <p className="hero-description">
          Aprenda inglês com aulas organizadas, pratique novas habilidades
          e evolua do básico ao avançado, de acordo com seus objetivos.
        </p>

        <div className="hero-actions">
          <Link to="/lessons" className="button-primary">
            Explorar aulas <span aria-hidden="true">→</span>
          </Link>

          <a href="#como-funciona" className="button-secondary">
            Conhecer a plataforma
          </a>
        </div>

        <p className="hero-note">
          Aprenda no seu tempo. Escolha o que faz sentido para você.
        </p>
      </section>

      <section className="categories" id="como-funciona">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE O CONTEÚDO</span>
            <h2>Aprenda do seu jeito</h2>
          </div>

          <p>
            Escolha uma área de estudo e encontre aulas adequadas
            aos seus objetivos.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.id}>
              <span className="category-number">
                {category.number}
              </span>

              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <span className="category-level">
                {category.level}
              </span>

              <Link
                to="/lessons"
                className="category-link"
                aria-label={`Explorar aulas de ${category.title}`}
              >
                Explorar aulas <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="learning-cta">
        <div>
          <span className="section-label">COMECE AGORA!</span>
          <h2>O próximo passo começa com uma aula.</h2>
          <p>
            Explore os conteúdos disponíveis e descubra o que você
            pode aprender hoje.
          </p>
        </div>

        <Link to="/lessons" className="button-primary">
          Encontrar minha aula <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  )
}

export default Home
