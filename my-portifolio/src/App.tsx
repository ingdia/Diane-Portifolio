import { Navigate, Route, Routes, BrowserRouter as Router } from 'react-router-dom'
import Header from './components/Header'
import ScrollManager from './components/ScrollManager'
import { ThemeProvider } from './context/ThemeContext'
import HomePage from './pages/HomePage'
import ProjectPage from './pages/ProjectPage'
import Contact from './sections/Contact'

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollManager />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Contact />
      </Router>
    </ThemeProvider>
  )
}

export default App
