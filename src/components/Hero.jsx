import { Download, Mail, Send, Instagram } from 'lucide-react'
import { Button } from './ui/button'
import { useLanguage } from '../context/LanguageContext'

export default function Hero() {
  const { lang } = useLanguage()

  const content = {
    en: {
      name: 'ALI RAAED',
      title: 'Full-Stack Developer & IT Specialist',
      description: 'I build scalable web applications and secure IT systems. Passionate about backend architecture, networking, and creating real-world technical solutions.',
      downloadCV: 'Download CV',
      getInTouch: 'Get In Touch'
    },
    ar: {
      name: 'علي رائد',
      title: 'مطور Full-Stack وأخصائي تقنية معلومات',
      description: 'أقوم ببناء تطبيقات ويب قابلة للتوسع وأنظمة تقنية آمنة، مع شغف خاص بهندسة البرمجيات الخلفية والشبكات وبناء حلول تقنية واقعية.',
      downloadCV: 'تحميل السيرة الذاتية',
      getInTouch: 'تواصل معي'
    }
  }

  const t = content[lang]

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-50/50 to-background dark:from-sky-950/20 dark:to-background">
      <div className="container mx-auto max-w-4xl text-center animate-fade-in">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 name-gradient tracking-tight">
          {t.name}
        </h1>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 text-muted-foreground">
          {t.title}
        </h2>

        <p className="text-lg sm:text-xl mb-8 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {t.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white border-0">
            <Download className="mr-2 h-5 w-5" />
            {t.downloadCV}
          </Button>
          <a href="#contact">
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-sky-300 text-sky-600 hover:bg-sky-50 hover:text-sky-700 dark:border-sky-600 dark:text-sky-400 dark:hover:bg-sky-950/50">
              <Mail className="mr-2 h-5 w-5" />
              {t.getInTouch}
            </Button>
          </a>
        </div>

        <div className="flex justify-center gap-6 mt-10 flex-wrap">
          <a href="https://t.me/allawi_raad" target="_blank" rel="noopener noreferrer" title="Telegram: @allawi_raad" className="group flex flex-col items-center gap-1">
            <div className="p-3 rounded-xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400 hover:bg-sky-200 dark:hover:bg-sky-800/60 transition-all duration-300 group-hover:scale-110">
              <Send className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium text-muted-foreground group-hover:text-sky-600 dark:group-hover:text-sky-400">Telegram</span>
          </a>
          <a href="https://www.instagram.com/allawi.raad?igsh=NHVmdHFrMDFrMnBn&utm_source=qr" target="_blank" rel="noopener noreferrer" title="Instagram: allawi.raad" className="group flex flex-col items-center gap-1">
            <div className="p-3 rounded-xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400 hover:bg-sky-200 dark:hover:bg-sky-800/60 transition-all duration-300 group-hover:scale-110">
              <Instagram className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium text-muted-foreground group-hover:text-sky-600 dark:group-hover:text-sky-400">Instagram</span>
          </a>
          <a href="mailto:ali@example.com" title="Email" className="group flex flex-col items-center gap-1">
            <div className="p-3 rounded-xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400 hover:bg-sky-200 dark:hover:bg-sky-800/60 transition-all duration-300 group-hover:scale-110">
              <Mail className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium text-muted-foreground group-hover:text-sky-600 dark:group-hover:text-sky-400">Email</span>
          </a>
        </div>
      </div>
    </section>
  )
}
