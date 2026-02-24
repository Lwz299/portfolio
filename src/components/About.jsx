import { Code, Network, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { lang } = useLanguage()

  const content = {
    en: {
      title: 'About Me',
      background: {
        title: 'Professional Background',
        p1: 'I am a Full-Stack Developer and IT Specialist with practical experience in backend and frontend development, networking, and system administration. I have built web applications using Django, FastAPI, and React, and I possess solid knowledge of networking fundamentals, CCNA concepts, and ISP environments.',
        p2: 'I enjoy solving complex technical problems, optimizing system performance, and continuously learning modern technologies to stay ahead in the IT field.'
      },
      summary: {
        title: 'Professional Summary',
        text: 'Results-driven developer with strong analytical thinking and problem-solving skills. Experienced in designing RESTful APIs, managing databases, and deploying applications. Capable of working independently or within teams under high-pressure environments while maintaining system reliability and security.'
      },
      objective: {
        title: 'Career Objective',
        text: 'My goal is to grow as a Software Engineer and Cybersecurity professional by building secure, scalable systems and contributing to innovative technology solutions that make real impact.'
      }
    },
    ar: {
      title: 'عني',
      background: {
        title: 'الخلفية المهنية',
        p1: 'أنا مطور Full-Stack وأخصائي تقنية معلومات أمتلك خبرة عملية في تطوير الواجهات الأمامية والخلفية، بالإضافة إلى الشبكات وإدارة الأنظمة. قمت ببناء تطبيقات ويب باستخدام Django و FastAPI و React، وأمتلك معرفة قوية بأساسيات الشبكات ومفاهيم CCNA وبيئات مزودي خدمة الإنترنت (ISP).',
        p2: 'أستمتع بحل المشكلات التقنية المعقدة، وتحسين أداء الأنظمة، ومواكبة أحدث التقنيات في مجال تكنولوجيا المعلومات.'
      },
      summary: {
        title: 'الملخص المهني',
        text: 'مطور يسعى لتحقيق النتائج يتمتع بمهارات تحليلية قوية وقدرة عالية على حل المشكلات. لدي خبرة في تصميم واجهات RESTful APIs، وإدارة قواعد البيانات، ونشر التطبيقات. أستطيع العمل بشكل مستقل أو ضمن فريق في بيئات عمل تتطلب تحمل الضغط مع الحفاظ على استقرار وأمان الأنظمة.'
      },
      objective: {
        title: 'الهدف المهني',
        text: 'أسعى إلى التطور كمطور برمجيات ومتخصص في الأمن السيبراني من خلال بناء أنظمة آمنة وقابلة للتوسع والمساهمة في تطوير حلول تقنية مبتكرة ذات تأثير حقيقي.'
      }
    }
  }

  const t = content[lang]
  const isRtl = lang === 'ar'

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/30 dark:bg-sky-950/10" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.title}</h2>
          <div className="section-divider w-24"></div>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sky-700 dark:text-sky-300">
                <Code className="h-5 w-5 text-sky-500" />
                {t.background.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{t.background.p1}</p>
              <p className="text-muted-foreground leading-relaxed mt-4">{t.background.p2}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sky-700 dark:text-sky-300">
                <Shield className="h-5 w-5 text-sky-500" />
                {t.summary.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{t.summary.text}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sky-700 dark:text-sky-300">
                <Network className="h-5 w-5 text-sky-500" />
                {t.objective.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{t.objective.text}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
