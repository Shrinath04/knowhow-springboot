import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true
})

export const signup = (data) => api.post('/users/signup', data)
export const login  = (data) => api.post('/users/login', data)
export const logout = ()     => api.get('/users/logout')

export const getQuestions   = (subject)          => api.get(`/questions/${subject}`)
export const searchQuestion = (subject, q)       => api.post(`/questions/${subject}/search`, { question: q })
export const addQuestion    = (subject, q)       => api.post(`/questions/${subject}`, { question: q })
export const addAnswer      = (questionId, ans)  => api.post('/questions/answers', { questionId, answer: ans })
