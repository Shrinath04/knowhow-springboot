import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../api/api'
import styles from './AuthPage.module.css'

export default function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await login(form)
      if (res.data.success) {
        sessionStorage.setItem('kh_user', JSON.stringify(res.data.data))
        navigate('/questions/english')
      } else {
        setError(res.data.message)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.brand}><i className="fa fa-book" /> &nbsp;Know-How</span>
        <span className={styles.tagline}>Discussion Forum &nbsp;<i className="fa fa-user" /></span>
      </header>
      <div className={styles.card}>
        <h1 className={styles.title}>Sign In</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputField}>
            <i className="fa-solid fa-envelope" />
            <input
              type="email" name="email" placeholder="Email"
              value={form.email} onChange={handleChange}
              autoComplete="off" required
            />
          </div>
          <div className={styles.inputField}>
            <i className="fa-solid fa-lock" />
            <input
              type="password" name="password" placeholder="Password"
              value={form.password} onChange={handleChange}
              autoComplete="off" required
            />
          </div>
          {error && <p className={styles.error}><i className="fa fa-exclamation-circle" /> {error}</p>}
          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
        <p className={styles.link}>New user? <Link to="/signup">Sign up here!</Link></p>
      </div>
    </div>
  )
}
