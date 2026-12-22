import { Link, useParams } from 'react-router-dom'
import { lessons, categories, levels } from '../data/lessons'
import './LessonDetail.css'

function LessonDetail() {
  // Captura o ID que aparece na URL.
  const { id } = useParams()

  // Procura no array a aula que possui esse ID.
  const lesson = lessons.find((item) => item.id === id)

  // Se o ID não existir, apresenta uma mensagem.
  if (!lesson) {
    return (
      <section className="lesson-not-found">
        <h1>Aula não encontrada</h1>
        <p>Não conseguimos localizar essa aula.</p>
        <Link to="/lessons">Voltar ao catálogo</Link>
      </section>
    )
  }

  // Busca os nomes legíveis da categoria e do nível.
  const categoryLabel = categories.find(
    (category) => category.id === lesson.category,
  )?.label

  const levelLabel = levels.find(
    (level) => level.id === lesson.level,
  )?.label

  return (
    <div className="lesson-detail">
      <Link to="/lessons" className="back-link">
        ← Voltar para as aulas
      </Link>

      <section className="lesson-detail-header">
        <span className="lesson-category">{categoryLabel}</span>

        <h1>{lesson.title}</h1>

        <p className="lesson-detail-description">
          {lesson.description}
        </p>

        <div className="lesson-detail-meta">
          <span>Nível: {levelLabel}</span>
          <span>Duração estimada: {lesson.duration} minutos</span>
        </div>
      </section>

      <section className="lesson-content">
        <h2>Sobre esta aula</h2>

        <p>
          Nesta aula, você vai estudar: {lesson.title}.
          O conteúdo será organizado para ajudar você a compreender
          o assunto e aplicá-lo em situações práticas.
        </p>

        <div className="lesson-content-placeholder">
          <h3>Conteúdo da aula</h3>
          <p>
            Estamos preparando os materiais, exemplos e atividades
            desta aula. Em breve, você poderá começar a estudar aqui.
          </p>
        </div>
      </section>
    </div>
  )
}

export default LessonDetail;
