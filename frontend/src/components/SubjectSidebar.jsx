import { useNavigate, useParams } from 'react-router-dom'
import styles from './SubjectSidebar.module.css'

const SUBJECTS = [
  { label: 'English',   key: 'english' },
  { label: 'Maths',     key: 'mathematics' },
  { label: 'Physics',   key: 'physics' },
  { label: 'Chemistry', key: 'chemistry' },
  { label: 'Botany',    key: 'botany' },
  { label: 'Zoology',   key: 'zoology' },
  { label: 'Computer',  key: 'computer' },
]

export default function SubjectSidebar() {
  const navigate = useNavigate()
  const { subject } = useParams()

  return (
    <nav className={styles.sidebar}>
      {SUBJECTS.map(s => (
        <button
          key={s.key}
          className={`${styles.subjectBtn} ${subject === s.key ? styles.active : ''}`}
          onClick={() => navigate(`/questions/${s.key}`)}
        >
          {s.label}
        </button>
      ))}
    </nav>
  )
}
