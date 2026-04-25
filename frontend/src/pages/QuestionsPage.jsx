import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import SubjectSidebar from '../components/SubjectSidebar'
import { getQuestions, searchQuestion, addQuestion, addAnswer } from '../api/api'
import styles from './QuestionsPage.module.css'

const SUBJECT_LABELS = {
  physics: 'Physics', mathematics: 'Maths', english: 'English',
  chemistry: 'Chemistry', botany: 'Botany', zoology: 'Zoology', computer: 'Computer Science'
}

export default function QuestionsPage() {
  const { subject } = useParams()
  const [questions, setQuestions]       = useState([])
  const [loading, setLoading]           = useState(true)
  const [searchTerm, setSearchTerm]     = useState('')
  const [searchResult, setSearchResult] = useState(null)   // null = show all
  const [searchError, setSearchError]   = useState('')
  const [showAddQues, setShowAddQues]   = useState(false)
  const [newQuestion, setNewQuestion]   = useState('')
  const [addQuesErr, setAddQuesErr]     = useState('')
  const [answerInputs, setAnswerInputs] = useState({})      // { questionId: text }
  const [openAnswerBox, setOpenAnswerBox] = useState(null)  // question id
  const [actionMsg, setActionMsg]       = useState('')

  const fetchQuestions = useCallback(async () => {
    setLoading(true)
    setSearchResult(null)
    setSearchError('')
    try {
      const res = await getQuestions(subject)
      setQuestions(res.data.data || [])
    } catch {
      setQuestions([])
    } finally {
      setLoading(false)
    }
  }, [subject])

  useEffect(() => {
    fetchQuestions()
    setSearchTerm('')
    setOpenAnswerBox(null)
    setAnswerInputs({})
  }, [fetchQuestions])

  /* ── Search ── */
  const handleSearch = async e => {
    e.preventDefault()
    if (!searchTerm.trim()) { setSearchError('Search field cannot be empty.'); return }
    setSearchError('')
    try {
      const res = await searchQuestion(subject, searchTerm)
      if (res.data.success && res.data.data) {
        setSearchResult(res.data.data)
      } else {
        setSearchResult(null)
        setSearchError('Question not found.')
      }
    } catch {
      setSearchError('Question not found.')
    }
  }

  const clearSearch = () => { setSearchResult(null); setSearchError(''); setSearchTerm('') }

  /* ── Voice to text ── */
  const handleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.')
      return
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SR()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.onresult = e => setSearchTerm(e.results[0][0].transcript)
    recognition.start()
  }

  /* ── Add Question ── */
  const handleAddQuestion = async e => {
    e.preventDefault()
    if (!newQuestion.trim()) { setAddQuesErr('Question cannot be empty.'); return }
    setAddQuesErr('')
    try {
      await addQuestion(subject, newQuestion)
      setNewQuestion('')
      setShowAddQues(false)
      setActionMsg('Question added!')
      fetchQuestions()
      setTimeout(() => setActionMsg(''), 3000)
    } catch (err) {
      setAddQuesErr(err.response?.data?.message || 'Failed to add question.')
    }
  }

  /* ── Add Answer ── */
  const handleAddAnswer = async (questionId) => {
    const text = answerInputs[questionId]
    if (!text?.trim()) return
    try {
      await addAnswer(questionId, text)
      setAnswerInputs(a => ({ ...a, [questionId]: '' }))
      setOpenAnswerBox(null)
      setActionMsg('Answer added!')
      fetchQuestions()
      setTimeout(() => setActionMsg(''), 3000)
    } catch {
      setActionMsg('Failed to add answer.')
      setTimeout(() => setActionMsg(''), 3000)
    }
  }

  const displayList = searchResult ? [searchResult] : questions

  return (
    <div className={styles.layout}>
      <Navbar />
      <div className={styles.body}>
        <SubjectSidebar />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <h2 className={styles.pageTitle}>
              <i className={`fa fa-graduation-cap`} /> &nbsp;
              {SUBJECT_LABELS[subject] || subject} Discussion
            </h2>
            {actionMsg && <span className={styles.actionMsg}>{actionMsg}</span>}
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearch} className={styles.searchBar}>
            <div className={styles.searchInput}>
              <i className="fa fa-search" />
              <input
                type="text"
                placeholder="Search your question…"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              {searchResult && (
                <button type="button" className={styles.clearBtn} onClick={clearSearch}>
                  <i className="fa fa-times" />
                </button>
              )}
            </div>
            <button type="submit" className={styles.searchBtn}>
              <i className="fa fa-search" /> Search
            </button>
            <button type="button" className={styles.addBtn} onClick={() => setShowAddQues(true)}>
              <i className="fa fa-plus" /> Add
            </button>
            <button type="button" className={styles.micBtn} onClick={handleVoice}>
              <i className="fa fa-microphone" />
            </button>
          </form>

          {searchError && (
            <div className={styles.alertError}>
              <i className="fa fa-exclamation-circle" /> {searchError}
            </div>
          )}

          {/* Questions list */}
          {loading ? (
            <div className={styles.loader}><i className="fa fa-spinner fa-spin" /> Loading…</div>
          ) : displayList.length === 0 ? (
            <div className={styles.empty}>
              <i className="fa fa-folder-open" /> No questions yet. Be the first to ask!
            </div>
          ) : (
            <ol className={styles.questionList}>
              {displayList.map((q, idx) => (
                <li key={q.id} className={styles.questionItem}>
                  <div className={styles.questionRow}>
                    <span className={styles.questionText}>
                      <span className={styles.qNum}>{idx + 1}.</span> {q.question}
                    </span>
                    <button
                      className={styles.answerToggleBtn}
                      onClick={() => setOpenAnswerBox(openAnswerBox === q.id ? null : q.id)}
                    >
                      <i className="fa fa-reply" /> Answer
                    </button>
                  </div>

                  {/* Existing answers */}
                  {q.answers && q.answers.length > 0 && (
                    <ul className={styles.answerList}>
                      {q.answers.map((ans, i) => (
                        <li key={ans.id} className={styles.answerItem}>
                          <span className={styles.ansNum}>{i + 1}.</span>
                          {ans.answerText}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Answer input box */}
                  {openAnswerBox === q.id && (
                    <div className={styles.answerInputBox}>
                      <textarea
                        placeholder="Write your answer…"
                        value={answerInputs[q.id] || ''}
                        onChange={e => setAnswerInputs(a => ({ ...a, [q.id]: e.target.value }))}
                        rows={3}
                      />
                      <div className={styles.answerActions}>
                        <button
                          className={styles.submitAnsBtn}
                          onClick={() => handleAddAnswer(q.id)}
                        >
                          <i className="fa fa-check" /> Submit
                        </button>
                        <button
                          className={styles.cancelAnsBtn}
                          onClick={() => setOpenAnswerBox(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          )}
        </main>
      </div>

      {/* Add Question Modal */}
      {showAddQues && (
        <div className={styles.modalOverlay} onClick={() => setShowAddQues(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowAddQues(false)}>&times;</button>
            <h2 className={styles.modalTitle}><i className="fa fa-plus-circle" /> Add Question</h2>
            <form onSubmit={handleAddQuestion} className={styles.modalForm}>
              <textarea
                placeholder="Type your question…"
                value={newQuestion}
                onChange={e => setNewQuestion(e.target.value)}
                rows={4}
                className={styles.modalTextarea}
              />
              {addQuesErr && <p className={styles.alertError}>{addQuesErr}</p>}
              <button type="submit" className={styles.modalSubmitBtn}>
                <i className="fa fa-paper-plane" /> Post Question
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
