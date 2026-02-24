import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Send, Instagram } from 'lucide-react'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Dashboard from './pages/Dashboard'

function PortfolioLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Gallery />
        <Contact />
      </main>
      <footer className="py-12 px-4 border-t bg-sky-50/50 dark:bg-sky-950/20">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Ali Raaed. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="https://t.me/allawi_raad" target="_blank" rel="noopener noreferrer" aria-label="Telegram @allawi_raad" className="p-2 rounded-lg text-sky-600 hover:text-sky-700 hover:bg-sky-100 dark:text-sky-400 dark:hover:text-sky-300 dark:hover:bg-sky-900/30 transition-all" title="Telegram: @allawi_raad">
                <Send className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/allawi.raad?igsh=NHVmdHFrMDFrMnBn&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram allawi.raad" className="p-2 rounded-lg text-sky-600 hover:text-sky-700 hover:bg-sky-100 dark:text-sky-400 dark:hover:text-sky-300 dark:hover:bg-sky-900/30 transition-all" title="Instagram: allawi.raad">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Routes>
            <Route path="/" element={<PortfolioLayout />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
