import { useState } from 'react'

type Scene = 'identity' | 'rejected' | 'italian' | 'invitation'

const noButtonPositions = [
  { left: '68%', top: '22%' },
  { left: '9%', top: '58%' },
  { left: '72%', top: '67%' },
  { left: '16%', top: '15%' },
  { left: '60%', top: '46%' },
]

function HeartIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 27.2 5.3 17.1C-1.6 10.7 2.4 3.8 8.8 4.1c3.5.2 5.8 2.5 7.2 4.6 1.4-2.1 3.7-4.4 7.2-4.6 6.4-.3 10.4 6.6 3.5 13L16 27.2Z" />
    </svg>
  )
}

function SparkleIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 1c.7 9.9 5.1 14.3 15 15-9.9.7-14.3 5.1-15 15-.7-9.9-5.1-14.3-15-15C10.9 15.3 15.3 10.9 16 1Z" />
    </svg>
  )
}

function PineSprig({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      className={`pine-sprig pine-sprig--${side}`}
      viewBox="0 0 220 150"
      aria-hidden="true"
    >
      <path className="twig" d="M12 135C62 91 109 59 204 13" />
      <path className="needle" d="m50 102-4-47M60 94l28-43M79 81l5-53M93 73l34-38M116 60l18-45M135 48l40-30M158 37l16-27" />
      <path className="needle" d="m40 112 46 5M61 94l48 5M84 79l48 1M108 64l43-4M133 50l38-9M157 37l32-10" />
      <circle className="berry" cx="66" cy="99" r="8" />
      <circle className="berry" cx="82" cy="107" r="7" />
      <circle className="berry" cx="145" cy="43" r="7" />
    </svg>
  )
}

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 22 }, (_, index) => (
        <span
          key={index}
          style={
            {
              '--snow-left': `${(index * 47) % 100}%`,
              '--snow-delay': `${(index % 8) * -1.2}s`,
              '--snow-duration': `${8 + (index % 6)}s`,
              '--snow-size': `${3 + (index % 4)}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <main className="page-shell">
      <Snowfall />
      <div className="glow glow--one" />
      <div className="glow glow--two" />
      <PineSprig side="left" />
      <PineSprig side="right" />
      <HeartIcon className="floating-heart floating-heart--one" />
      <HeartIcon className="floating-heart floating-heart--two" />
      <SparkleIcon className="floating-sparkle floating-sparkle--one" />
      <SparkleIcon className="floating-sparkle floating-sparkle--two" />
      {children}
      <p className="footer-note">Speciaal voor jou gemaakt, met heel veel liefde</p>
    </main>
  )
}

function IdentityScene({
  onYes,
  onNo,
}: {
  onYes: () => void
  onNo: () => void
}) {
  return (
    <section className="card card--identity">
      <div className="eyebrow">
        <span />
        Een kleine kerstverrassing
        <span />
      </div>
      <div className="heart-seal">
        <HeartIcon />
      </div>
      <p className="chapter">Hoofdstuk één</p>
      <h1>Ben jij mijn<br /><em>bijzondere persoon?</em></h1>
      <p className="intro">Deze verrassing is maar voor één iemand bedoeld. Even controleren...</p>

      <div className="clue-card">
        <div className="clue">
          <span className="clue-icon">S</span>
          <span><small>Naam</small><strong>Stacey</strong></span>
        </div>
        <div className="clue">
          <span className="clue-icon">17</span>
          <span><small>Leeftijd</small><strong>17 jaar</strong></span>
        </div>
        <div className="clue clue--wide">
          <span className="clue-icon clue-icon--heart"><HeartIcon /></span>
          <span><small>Dol op</small><strong>Dieren &amp; bloemen</strong></span>
        </div>
        <div className="clue clue--wide">
          <span className="clue-icon clue-icon--pin">B</span>
          <span><small>Geboren in</small><strong>Breda</strong></span>
        </div>
      </div>

      <h2>Klopt dit allemaal?</h2>
      <div className="button-row">
        <button className="button button--primary" onClick={onYes}>
          <HeartIcon /> Ja, dat ben ik!
        </button>
        <button className="button button--secondary" onClick={onNo}>
          Nee, helaas
        </button>
      </div>
    </section>
  )
}

function RejectedScene({ onBack }: { onBack: () => void }) {
  return (
    <section className="card card--message">
      <div className="holly-mark">
        <span />
        <span />
        <span />
      </div>
      <p className="chapter">Oeps...</p>
      <h1>Dan is dit cadeau<br /><em>niet voor jou</em></h1>
      <div className="divider"><HeartIcon /></div>
      <p className="message-copy">
        Deze website is speciaal voor Stacey gemaakt. Sluit de website maar
        weer en ga snel weg voordat je de verrassing verklapt.
      </p>
      <button className="button button--secondary" onClick={onBack}>
        Toch nog eens kijken
      </button>
    </section>
  )
}

function ItalianScene({
  onYes,
}: {
  onYes: () => void
}) {
  const [noCount, setNoCount] = useState(0)
  const noHasVanished = noCount >= 5
  const position = noButtonPositions[Math.min(noCount, 4)]

  return (
    <section className="card card--italian">
      <div className="eyebrow">
        <span />
        De allerbelangrijkste vraag
        <span />
      </div>
      <div className="plate-illustration" aria-hidden="true">
        <div className="plate">
          <span className="pasta pasta--one" />
          <span className="pasta pasta--two" />
          <span className="pasta pasta--three" />
          <HeartIcon />
        </div>
        <span className="fork" />
        <span className="knife" />
      </div>
      <p className="chapter">Hoofdstuk twee</p>
      <h1>Hou jij van<br /><em>Italiaans eten?</em></h1>
      <p className="intro">
        Denk goed na... er is hier eigenlijk maar één goed antwoord.
      </p>

      <div className={`choice-arena ${noHasVanished ? 'choice-arena--won' : ''}`}>
        <button
          className={`button button--primary yes-button ${noHasVanished ? 'yes-button--giant' : ''}`}
          onClick={onYes}
        >
          <HeartIcon /> Jazeker!
        </button>

        {!noHasVanished && (
          <button
            className="button button--secondary runaway-button"
            style={{
              left: position.left,
              top: position.top,
              transform: `scale(${1 - noCount * 0.12})`,
            }}
            onClick={() => setNoCount((count) => count + 1)}
            aria-label={`Nee, poging ${noCount + 1} van 5`}
          >
            Nee
          </button>
        )}

        {noCount > 0 && !noHasVanished && (
          <p className="tease" key={noCount}>
            {noCount === 1 && 'Weet je het zeker?'}
            {noCount === 2 && 'Die knop werkt niet echt mee...'}
            {noCount === 3 && 'Volgens mij bedoel je “ja”.'}
            {noCount === 4 && 'Nog één poging dan!'}
          </p>
        )}
        {noHasVanished && <p className="tease tease--final">Kijk, nu is de keuze makkelijk.</p>}
      </div>
    </section>
  )
}

function InvitationScene() {
  return (
    <section className="card card--invitation">
      <div className="ribbon"><span>Voor Stacey</span></div>
      <div className="invitation-inner">
        <p className="chapter">De verrassing</p>
        <h1>Wil je met mij<br /><em>uit eten?</em></h1>
        <div className="ornament-divider">
          <span />
          <HeartIcon />
          <span />
        </div>
        <p className="invitation-copy">
          Ik wil je graag meenemen voor een gezellige avond samen, vol lekker
          eten, fijne gesprekken en mooie herinneringen.
        </p>

        <div className="restaurant-card">
          <p>Onze bestemming</p>
          <h2>Is Morus</h2>
          <span>Italiaans genieten</span>
          <div className="location-line">
            <span className="location-pin" />
            Alphen aan den Rijn
          </div>
        </div>

        <div className="date-note">
          <SparkleIcon />
          <div>
            <small>Wanneer?</small>
            <strong>Op een mooie avond in de toekomst</strong>
            <p>De datum kiezen we gezellig samen.</p>
          </div>
          <SparkleIcon />
        </div>

        <p className="closing">Mijn favoriete cadeau is tijd met jou.</p>
        <HeartIcon className="closing-heart" />
      </div>
    </section>
  )
}

export default function App() {
  const [scene, setScene] = useState<Scene>('identity')

  return (
    <PageFrame>
      {scene === 'identity' && (
        <IdentityScene
          onYes={() => setScene('italian')}
          onNo={() => setScene('rejected')}
        />
      )}
      {scene === 'rejected' && <RejectedScene onBack={() => setScene('identity')} />}
      {scene === 'italian' && <ItalianScene onYes={() => setScene('invitation')} />}
      {scene === 'invitation' && <InvitationScene />}
    </PageFrame>
  )
}
