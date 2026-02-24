import { useState } from 'react'
import { Mail, Send, Instagram } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Separator } from './ui/separator'
import { useLanguage } from '../context/LanguageContext'

export default function Contact() {
  const { lang } = useLanguage()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const content = {
    en: {
      title: 'Get In Touch',
      subtitle: "Let's build something great together.",
      subtitle2: 'Feel free to reach out for collaboration or opportunities.',
      sendMessage: 'Send a Message',
      formDesc: "Fill out the form below and I'll get back to you as soon as possible.",
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'your.email@example.com',
      message: 'Message',
      messagePlaceholder: 'Your message...',
      send: 'Send Message',
      contactInfo: 'Contact Information',
      contactDesc: 'Reach out through any of these channels',
      socialMedia: 'Social Media',
      availability: 'Availability',
      availabilityText: 'Currently available for freelance work and collaboration opportunities.'
    },
    ar: {
      title: 'تواصل معي',
      subtitle: 'لنبنِ شيئاً مميزاً معاً.',
      subtitle2: 'يسعدني التواصل معكم لأي فرصة عمل أو تعاون مهني.',
      sendMessage: 'إرسال رسالة',
      formDesc: 'املأ النموذج أدناه وسأتواصل معك في أقرب وقت.',
      name: 'الاسم',
      namePlaceholder: 'اسمك',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'بريدك@example.com',
      message: 'الرسالة',
      messagePlaceholder: 'رسالتك...',
      send: 'إرسال الرسالة',
      contactInfo: 'معلومات التواصل',
      contactDesc: 'تواصل عبر أي من هذه القنوات',
      socialMedia: 'وسائل التواصل',
      availability: 'التوفر',
      availabilityText: 'متاح حالياً للعمل الحر وفرص التعاون المهني.'
    }
  }

  const t = content[lang]
  const isRtl = lang === 'ar'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const [submitStatus, setSubmitStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitStatus('loading')
    try {
      const apiUrl = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:3001' : '')
      const res = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch (err) {
      setSubmitStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.title}</h2>
          <div className="section-divider w-24 mb-4"></div>
          <p className="text-lg text-muted-foreground mb-2">{t.subtitle}</p>
          <p className="text-muted-foreground">{t.subtitle2}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                {t.sendMessage}
              </CardTitle>
              <CardDescription>{t.formDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="text-sm font-medium mb-2 block">{t.name}</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500" placeholder={t.namePlaceholder} />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium mb-2 block">{t.email}</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500" placeholder={t.emailPlaceholder} />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium mb-2 block">{t.message}</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="5" className="w-full px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 resize-none" placeholder={t.messagePlaceholder} />
                </div>
                {submitStatus === 'success' && (
                  <p className="text-sm text-green-600 dark:text-green-400">
                    {lang === 'en' ? 'Message sent successfully!' : 'تم إرسال الرسالة بنجاح!'}
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-sm text-red-500">
                    {lang === 'en' ? 'Failed to send. Please try again or contact via Telegram.' : 'فشل الإرسال. جرب مرة أخرى أو تواصل عبر تيليجرام.'}
                  </p>
                )}
                <Button type="submit" className="w-full bg-sky-500 hover:bg-sky-600 text-white" disabled={submitStatus === 'loading'}>
                  <Send className="mr-2 h-4 w-4" />
                  {submitStatus === 'loading' ? (lang === 'en' ? 'Sending...' : 'جاري الإرسال...') : t.send}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t.contactInfo}</CardTitle>
              <CardDescription>{t.contactDesc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Email</h3>
                <a href="mailto:ali@example.com" className="text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 hover:underline flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  ali@example.com
                </a>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-4">{t.socialMedia}</h3>
                <div className="flex flex-wrap gap-4">
                  <a href="https://t.me/allawi_raad" target="_blank" rel="noopener noreferrer" title="Telegram: @allawi_raad" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-800/50 transition-colors border border-sky-200 dark:border-sky-800">
                    <Send className="h-5 w-5" />
                    <span>@allawi_raad</span>
                  </a>
                  <a href="https://www.instagram.com/allawi.raad?igsh=NHVmdHFrMDFrMnBn&utm_source=qr" target="_blank" rel="noopener noreferrer" title="Instagram: allawi.raad" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-800/50 transition-colors border border-sky-200 dark:border-sky-800">
                    <Instagram className="h-5 w-5" />
                    <span>allawi.raad</span>
                  </a>
                </div>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">{t.availability}</h3>
                <p className="text-sm text-muted-foreground">{t.availabilityText}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
