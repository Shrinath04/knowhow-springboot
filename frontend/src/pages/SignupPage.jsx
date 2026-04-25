import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signup } from '../api/api'
import styles from './AuthPage.module.css'

export default function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await signup(form)
      if (res.data.success) {
        navigate('/')
      } else {
        setError(res.data.message)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.')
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
        <h1 className={styles.title}>Sign Up</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputField}>
            <i className="fa-solid fa-user" />
            <input
              type="text" name="name" placeholder="Name"
              value={form.name} onChange={handleChange} required
            />
          </div>
          <div className={styles.inputField}>
            <i className="fa-solid fa-envelope" />
            <input
              type="email" name="email" placeholder="Email"
              value={form.email} onChange={handleChange} required
            />
          </div>
          <div className={styles.inputField}>
            <i className="fa-solid fa-lock" />
            <input
              type="password" name="password" placeholder="Password"
              value={form.password} onChange={handleChange} required
            />
          </div>
          {error && <p className={styles.error}><i className="fa fa-exclamation-circle" /> {error}</p>}
          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Signing up…' : 'Sign Up'}
          </button>
        </form>
        <p className={styles.link}>Already a user? <Link to="/">Login!</Link></p>
      </div>
    </div>
  )
}
