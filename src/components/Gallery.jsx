import { useState } from 'react'
import { X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const IMAGES = [
  '/assets-image/photo_5253863082239401437_x.jpg',
  '/assets-image/photo_5253863082239401440_y.jpg',
  '/assets-image/photo_5253863082239401441_y.jpg',
  '/assets-image/photo_5253863082239401442_y.jpg',
  '/assets-image/photo_5253863082239401443_y.jpg',
  '/assets-image/photo_5253863082239401444_y.jpg',
  '/assets-image/photo_5253863082239401445_x.jpg',
  '/assets-image/photo_5253863082239401446_x.jpg',
  '/assets-image/photo_5253863082239401447_y.jpg',
  '/assets-image/photo_5253863082239401448_y.jpg'
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)
  const { lang } = useLanguage()

  const content = {
    en: {
      title: 'Photo Gallery',
      subtitle: 'A collection of moments and work highlights'
    },
    ar: {
      title: 'معرض الصور',
      subtitle: 'مجموعة من اللحظات وأبرز الأعمال'
    }
  }

  const t = content[lang]

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/20 dark:bg-sky-950/5">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.title}</h2>
          <div className="section-divider w-24 mb-4"></div>
          <p className="text-muted-foreground max-w-xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {IMAGES.map((src, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(src)}
              className="group relative aspect-square overflow-hidden rounded-xl border-2 border-transparent hover:border-sky-400 dark:hover:border-sky-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.parentElement?.classList.add('hidden')
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={selectedImage}
            alt="Enlarged view"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
