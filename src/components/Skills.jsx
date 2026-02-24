import { Code, Globe, Database, Network, Wrench } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { useLanguage } from '../context/LanguageContext'

const skillCategories = [
  { icon: Code, titleEn: 'Backend Development', titleAr: 'تطوير الواجهة الخلفية', skills: ['Django', 'FastAPI', 'REST APIs'] },
  { icon: Globe, titleEn: 'Frontend Development', titleAr: 'تطوير الواجهة الأمامية', skills: ['React', 'HTML', 'CSS', 'JavaScript'] },
  { icon: Database, titleEn: 'Databases', titleAr: 'قواعد البيانات', skills: ['PostgreSQL', 'MySQL'] },
  { icon: Network, titleEn: 'Networking', titleAr: 'الشبكات', skills: ['CCNA Fundamentals', 'TCP/IP', 'Routing & Switching'] },
  { icon: Wrench, titleEn: 'Tools & Technologies', titleAr: 'الأدوات والتقنيات', skills: ['Git', 'Docker (Basic)', 'Linux', 'Windows Server'] }
]

export default function Skills() {
  const { lang } = useLanguage()

  const content = {
    en: { title: 'Skills' },
    ar: { title: 'المهارات' }
  }

  const t = content[lang]
  const isRtl = lang === 'ar'

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.title}</h2>
          <div className="section-divider w-24"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            const title = lang === 'en' ? category.titleEn : category.titleAr
            return (
              <Card key={index} className="hover:shadow-lg hover:shadow-sky-100 dark:hover:shadow-sky-900/20 transition-all duration-300 border-sky-100 dark:border-sky-900/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sky-700 dark:text-sky-300">
                    <Icon className="h-5 w-5 text-sky-500" />
                    {title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
