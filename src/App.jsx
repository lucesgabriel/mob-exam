import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ExamProvider } from './context/ExamContext'
import ExamConfig from './components/ExamConfig/ExamConfig'
import ExamView from './components/ExamView/ExamView'
import Results from './components/Results/Results'
import History from './components/History/History'
import ThemeToggle from './components/common/ThemeToggle'
import './styles/App.css'

function App() {
  return (
    <ExamProvider>
      <Router>
        <div className="app">
          <header className="app-header">
            <div className="app-header-content container">
              <div className="app-header-text">
                <h1 className="app-title">
                  <span className="title-main">Examen MOB</span>
                  <span className="title-sparkle">✨</span>
                </h1>
                <p className="app-subtitle">Método de la Ovulación Billings®</p>
              </div>
              <ThemeToggle />
            </div>
          </header>
          <main className="app-main">
            <Routes>
              <Route path="/" element={<ExamConfig />} />
              <Route path="/exam" element={<ExamView />} />
              <Route path="/results" element={<Results />} />
              <Route path="/history" element={<History />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ExamProvider>
  )
}

export default App
