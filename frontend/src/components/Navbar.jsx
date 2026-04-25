import { useNavigate } from 'react-router-dom'
import { logout } from '../api/api'
import styles from './Navbar.module.css'

export default function Navbar() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try { await logout() } catch (_) {}
    sessionStorage.removeItem('kh_user')
    navigate('/')
  }

  return (
    <header className={styles.navbar}>
      <button className={styles.logoutBtn} onClick={handleLogout} title="Logout">
        <i className="fa fa-sign-out" />
      </button>
      <span className={styles.brand}>
        <i className="fa fa-book" /> &nbsp;Know-How
      </span>
      <span className={styles.tagline}>
        Discussion Forum &nbsp;<i className="fa fa-user" />
      </span>
    </header>
  )
}
