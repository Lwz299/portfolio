import { Building2, Warehouse, Trophy, ExternalLink, Github } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useLanguage } from '../context/LanguageContext'

function Projects() {
  const { lang } = useLanguage()

  const projects = [
    {
      icon: Building2,
      titleEn: 'Al-Tadamun Insurance Company',
      titleAr: 'شركة التضامن للتأمين',
      descriptionEn: 'Designed and developed a complete corporate website for Al-Tadamun Insurance Company, including service management, policy information, structured content management, and multi-department integration.',
      descriptionAr: 'قمت بتصميم وتطوير موقع إلكتروني متكامل لشركة التضامن للتأمين يشمل إدارة الخدمات، عرض وثائق التأمين، تنظيم المحتوى، وربط عدة أقسام ضمن نظام موحد.',
      highlightsEn: ['Developed backend logic and database structure', 'Built dynamic content management features', 'Integrated multiple service sections', 'Focused on security, performance, and scalability'],
      highlightsAr: ['تصميم وبناء قاعدة البيانات ومنطق النظام الخلفي', 'تطوير إدارة محتوى ديناميكية', 'دمج عدة خدمات ضمن منصة واحدة', 'التركيز على الأمان والأداء وقابلية التوسع'],
      tags: ['Django', 'React', 'PostgreSQL', 'Full-Stack'],
      color: 'from-sky-400 to-sky-600'
    },
    {
      icon: Warehouse,
      titleEn: 'Pharmacy Warehouse Order Management System',
      titleAr: 'نظام إدارة طلبات مذاخر الأدوية',
      descriptionEn: 'Developed a web-based system for managing pharmacy warehouse orders, tracking requests, organizing supply chains, and improving communication between distributors and pharmacies.',
      descriptionAr: 'قمت بتطوير نظام ويب لإدارة طلبات مذاخر الأدوية يتضمن تتبع الطلبات، تنظيم سلسلة التوريد، وتحسين التواصل بين المذاخر والصيدليات.',
      highlightsEn: ['Order tracking and status management', 'Structured database for medicines and suppliers', 'Role-based access control', 'Optimized workflow for faster processing'],
      highlightsAr: ['تتبع حالة الطلبات وإدارتها', 'قاعدة بيانات منظمة للأدوية والموردين', 'صلاحيات وصول حسب نوع المستخدم', 'تحسين سير العمل وتقليل الأخطاء اليدوية'],
      tags: ['FastAPI', 'React', 'MySQL', 'System Management'],
      color: 'from-sky-500 to-cyan-500'
    },
    {
      icon: Trophy,
      titleEn: 'Hackathon Projects',
      titleAr: 'مشاريع الهاكثونات',
      descriptionEn: 'Participated in competitive programming hackathons where I collaborated within teams to design and implement innovative technical solutions under time constraints.',
      descriptionAr: 'شاركت في مسابقات برمجية تنافسية حيث تعاونت مع فرق لتصميم وتطوير حلول تقنية مبتكرة ضمن قيود زمنية.',
      highlightsEn: ['Rapid prototyping and MVP development', 'Team collaboration and problem-solving', 'Designing scalable and practical solutions', 'Presentation and pitching of technical ideas'],
      highlightsAr: ['النمذجة السريعة وتطوير MVP', 'التعاون الجماعي وحل المشكلات', 'تصميم حلول قابلة للتوسع وعملية', 'عرض وتقديم الأفكار التقنية'],
      tags: ['React', 'FastAPI', 'Team Work', 'Competition'],
      color: 'from-sky-400 to-teal-500'
    }
  ]

  const content = {
    en: {
      title: 'Projects',
      intro: 'Here are selected projects that demonstrate my experience in building real-world business applications, system management platforms, and competition-based solutions.',
      keyFeatures: 'Key Features:',
      code: 'Code',
      demo: 'Demo'
    },
    ar: {
      title: 'المشاريع',
      intro: 'فيما يلي مجموعة من المشاريع التي تعكس خبرتي في تطوير تطبيقات أعمال حقيقية، وأنظمة إدارية متكاملة، بالإضافة إلى حلول تم تطويرها ضمن مسابقات برمجية.',
      keyFeatures: 'أبرز الخصائص:',
      code: 'الكود',
      demo: 'عرض'
    }
  }

  const t = content[lang]
  const isRtl = lang === 'ar'

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/30 dark:bg-sky-950/10" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.title}</h2>
          <div className="section-divider w-24 mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t.intro}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon
            const title = lang === 'en' ? project.titleEn : project.titleAr
            const description = lang === 'en' ? project.descriptionEn : project.descriptionAr
            const highlights = lang === 'en' ? project.highlightsEn : project.highlightsAr
            return (
              <Card key={index} className="flex flex-col hover:shadow-lg hover:shadow-sky-100 dark:hover:shadow-sky-900/20 transition-all duration-300 border-sky-100 dark:border-sky-900/50">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{description}</p>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold mb-2">{t.keyFeatures}</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Github className="mr-2 h-4 w-4" />
                      {t.code}
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {t.demo}
                    </Button>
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

export default Projects
