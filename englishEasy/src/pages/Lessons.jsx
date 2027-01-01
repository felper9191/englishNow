
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lessons, categories, levels } from '../data/lessons'
import './Lessons.css'

function Lessons() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')

  const filteredLessons = lessons.filter((lesson) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      lesson.category === selectedCategory

    const matchesLevel =
      selectedLevel === 'all' ||
      lesson.level === selectedLevel

    return matchesCategory && matchesLevel
  })

  return (
    <div className="lessons-page">
      <section className="lessons-intro">
        <span className="section-label">CATÁLOGO DE APRENDIZAGuEM</span>
        <h1>Encontre sua próxima aula.</h1>
        <p>
          Explore os conteúdos, escolha seu nível e estude
          de acordo com seus objetivos.
        </p>
      </section>

      <section className="lessons-catalog">
        <div className="lessons-filters">
          <div className="filter-group">
            <label htmlFor="category-filter">Categoria</label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value)
              }
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="level-filter">Nível</label>
            <select
              id="level-filter"
              value={selectedLevel}
              onChange={(event) =>
                setSelectedLevel(event.target.value)
              }
            >
              {levels.map((level) => (
                <option key={level.id} value={level.id}>
                  {level.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lessons-results">
          <p className="lessons-count" aria-live="polite">
            {filteredLessons.length}{' '}
            {filteredLessons.length === 1
              ? 'aula encontrada'
              : 'aulas encontradas'}
          </p>

          {filteredLessons.length > 0 ? (
            <div className="lessons-grid">
              {filteredLessons.map((lesson) => (
                <article className="lesson-card" key={lesson.id}>
                  <div className="lesson-card-top">
                    <span className="lesson-level">
                      {levels.find(
                        (level) => level.id === lesson.level,
                      )?.label}
                    </span>

                    <span className="lesson-duration">
                      {lesson.duration} min
                    </span>
                  </div>

                  <h2>{lesson.title}</h2>
                  <p className="lesson-description">
                    {lesson.description}
                  </p>

                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="lesson-link"
                  >
                    Acessar aula <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="lessons-empty">
              <h2>Nenhuma aula encontrada</h2>
              <p>
                Tente selecionar outra categoria ou outro nível.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Lessons
