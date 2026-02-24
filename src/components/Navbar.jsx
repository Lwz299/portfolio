import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X, Languages } from 'lucide-react'
import { Button } from './ui/button'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { lang, setLang } = useLanguage()

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true'
    setDarkMode(isDark)
    if (isDark) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('darkMode', newDarkMode.toString())
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const toggleLang = () => {
    setLang(lang === 'en' ? 'ar' : 'en')
  }

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  const navItems = {
    en: { about: 'About', skills: 'Skills', projects: 'Projects', gallery: 'Gallery', contact: 'Contact' },
    ar: { about: 'عني', skills: 'المهارات', projects: 'المشاريع', gallery: 'المعرض', contact: 'تواصل' }
  }

  const nav = navItems[lang]

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-xl font-bold bg-gradient-to-r from-sky-500 via-sky-400 to-sky-600 bg-clip-text text-transparent hover:from-sky-600 hover:via-sky-500 hover:to-sky-700 transition-all duration-300"
          >
            {lang === 'en' ? 'ALI RAAED' : 'علي رائد'}
          </button>

          <div className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('about')} className="text-sm font-medium hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
              {nav.about}
            </button>
            <button onClick={() => scrollToSection('skills')} className="text-sm font-medium hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
              {nav.skills}
            </button>
            <button onClick={() => scrollToSection('projects')} className="text-sm font-medium hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
              {nav.projects}
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-sm font-medium hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
              {nav.gallery}
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
              {nav.contact}
            </button>
            <Button variant="ghost" size="sm" onClick={toggleLang} className="gap-1">
              <Languages className="h-4 w-4" />
              {lang === 'en' ? 'عربي' : 'EN'}
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <Button variant="ghost" size="icon" onClick={toggleLang}>
              {lang === 'en' ? 'عربي' : 'EN'}
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t">
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 text-sm font-medium hover:bg-sky-100 dark:hover:bg-sky-900/30 rounded-md hover:text-sky-600 dark:hover:text-sky-400">
              {nav.about}
            </button>
            <button onClick={() => scrollToSection('skills')} className="block w-full text-left px-4 py-2 text-sm font-medium hover:bg-sky-100 dark:hover:bg-sky-900/30 rounded-md hover:text-sky-600 dark:hover:text-sky-400">
              {nav.skills}
            </button>
            <button onClick={() => scrollToSection('projects')} className="block w-full text-left px-4 py-2 text-sm font-medium hover:bg-sky-100 dark:hover:bg-sky-900/30 rounded-md hover:text-sky-600 dark:hover:text-sky-400">
              {nav.projects}
            </button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left px-4 py-2 text-sm font-medium hover:bg-sky-100 dark:hover:bg-sky-900/30 rounded-md hover:text-sky-600 dark:hover:text-sky-400">
              {nav.gallery}
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-sm font-medium hover:bg-sky-100 dark:hover:bg-sky-900/30 rounded-md hover:text-sky-600 dark:hover:text-sky-400">
              {nav.contact}
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
