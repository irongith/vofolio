import { useState } from 'react'
import Nav from './components/Nav.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Work from './pages/Work.jsx'
import Work2 from './pages/Work2.jsx'
import './App.css'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="page">
      <Nav current={page} onNavigate={setPage} />
      <main className="main">
        {page === 'home' && <Home onNavigate={setPage} />}
        {page === 'about' && <About />}
        {page === 'work' && <Work onNavigate={setPage} />}
        {page === 'work2' && <Work2 onNavigate={setPage} />}
      </main>
    </div>
  )
}

export default App
