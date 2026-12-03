import { Link } from 'react-router-dom'
import { FiMessageCircle, FiMic, FiUsers } from 'react-icons/fi'
import { useApp } from '../lib/context'

export function Home() {
  const { t } = useApp()
  
  const cards = [
    {
      icon: <FiMessageCircle className="size-6" />,
      title: t('Text Chat', 'Ikiganiro cyanditse'),
      description: t('Preview a place to put your thoughts into words.', 'Gerageza gushyira ibitekerezo byawe mu magambo.'),
      link: '/app/chat'
    },
    {
      icon: <FiMic className="size-6" />,
      title: t('Voice Therapist', 'Vugana na Amina'),
      description: t('See how a voice-led support option could be presented.', 'Reba uburyo bwo gufashwa n\'ijwi.'),
      link: '/app/listen'
    },
    {
      icon: <FiUsers className="size-6" />,
      title: t('Support & Referrals', 'Ubufasha n\'kwohererwa'),
      description: t('Explore a route to people and services that may help.', 'Shakisha inzira y\'abantu na serivisi zishobora kugufasha.'),
      link: '/app/support'
    }
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-8 py-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-soft">
          <FiUsers className="size-4" />
          {t('A SPACE TO FIND SUPPORT', 'UMWANYA WO KUBONA UBUFASHA')}
        </div>
        <h1 className="text-4xl font-bold text-ink">
          {t('A clearer path to support', 'Inzira isobanutse yo kubona ubufasha')}
        </h1>
        <p className="text-lg text-soft">
          {t('Explore the ways YourVoice could help you find the right next step. This is an interactive navigation preview, not a connected support service.', 'Shakisha uburyo YourVoice ishobora kukugirira ubufasha. Iyi ni preview y\'navigation, si serivisi nyayo.')}
        </p>
      </div>

      {/* Explore your options */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-ink">
          {t('Explore your options', 'Shakisha amahitamo yawe')}
        </h2>
        
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <Link
              key={index}
              to={card.link}
              className="group rounded-xl bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02]"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-leaf text-pine">
                {card.icon}
              </div>
              <h3 className="mb-2 font-semibold text-ink group-hover:text-pine">
                {card.title}
              </h3>
              <p className="text-sm text-soft">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Emergency help section */}
      <div className="rounded-xl bg-mist p-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
            <FiUsers className="size-5 text-soft" />
          </div>
          <div className="flex-1 space-y-3">
            <h3 className="font-semibold text-ink">
              {t('Need immediate help?', 'Urashaka ubufasha bw\'ihutirwa?')}
            </h3>
            <p className="text-sm text-soft">
              {t('This prototype is not monitored and cannot respond to emergencies.', 'Iyi prototype ntiyitabwaho kandi ntishobora gusubiza ibihutirwa.')}
            </p>
            <Link
              to="/app/support"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-pine shadow-md hover:shadow-lg hover:bg-leaf transition-all"
            >
              {t('View safety guidance', 'Reba ubufasha bw\'umutekano')}
            </Link>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="pt-6">
        <p className="text-sm text-soft">
          {t('Navigation preview only. No messages are sent and no services are connected.', 'Preview ya navigation gusa. Nta butumwa bwoherezwa kandi nta serivisi zihujwe.')}
        </p>
      </div>
    </div>
  )
}
