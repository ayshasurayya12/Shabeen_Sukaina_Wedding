import { useEffect, useRef, useState } from 'react';

const WEDDING_DATE = new Date('2027-01-01T16:30:00+05:30');

const FALLING_HEARTS = [
  { left: '5%', delay: '0s', duration: '14s', size: 22, tint: 'gold' },
  { left: '12%', delay: '2.8s', duration: '17s', size: 18, tint: 'maroon' },
  { left: '20%', delay: '1.1s', duration: '15.5s', size: 24, tint: 'rose' },
  { left: '29%', delay: '4.6s', duration: '18.5s', size: 17, tint: 'gold' },
  { left: '38%', delay: '1.9s', duration: '16s', size: 21, tint: 'maroon' },
  { left: '47%', delay: '6.2s', duration: '15s', size: 19, tint: 'rose' },
  { left: '56%', delay: '0.6s', duration: '19s', size: 23, tint: 'gold' },
  { left: '65%', delay: '3.9s', duration: '16.5s', size: 18, tint: 'maroon' },
  { left: '74%', delay: '2.2s', duration: '17.5s', size: 25, tint: 'rose' },
  { left: '83%', delay: '5.1s', duration: '15.5s', size: 20, tint: 'gold' },
  { left: '91%', delay: '1.5s', duration: '18s', size: 22, tint: 'maroon' },
  { left: '96%', delay: '6.8s', duration: '16s', size: 18, tint: 'rose' },
];

function getTimeRemaining() {
  const diff = WEDDING_DATE.getTime() - Date.now();
  if (diff <= 0) {
    return { days: '00', hours: '00', mins: '00', secs: '00' };
  }
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
    mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
  };
}

function NikahIllustration() {
  return (
    <svg viewBox="0 0 180 155" fill="none" aria-hidden="true">
      <circle cx="90" cy="82" r="46" fill="#dfca9f" fillOpacity="0.28" />
      <g stroke="#5b4338" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="132" x2="158" y2="132" />
        <path d="M40 132 V78 L90 48 L140 78 V132" fill="#fdfaf4" />
        <path d="M76 56 C76 42, 104 42, 104 56" fill="#dfca9f" fillOpacity="0.55" />
        <line x1="90" y1="34" x2="90" y2="45" />
        <circle cx="90" cy="31" r="2.4" fill="#5e1722" stroke="none" />
        <path d="M80 132 V102 C80 94, 100 94, 100 102 V132" fill="#b89146" fillOpacity="0.35" />
        <path d="M52 114 V94 C52 88, 66 88, 66 94 V114 Z" fill="#dfca9f" fillOpacity="0.45" />
        <path d="M114 114 V94 C114 88, 128 88, 128 94 V114 Z" fill="#dfca9f" fillOpacity="0.45" />
        <path d="M148 132 Q150 106 153 90" />
        <path d="M153 90 Q143 86 138 92" />
        <path d="M153 90 Q162 85 168 91" />
      </g>
    </svg>
  );
}

function ReceptionIllustration() {
  return (
    <svg viewBox="0 0 180 155" fill="none" aria-hidden="true">
      <circle cx="92" cy="78" r="46" fill="#dfca9f" fillOpacity="0.28" />
      <g stroke="#5b4338" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="26" y1="132" x2="154" y2="132" />
        <path d="M46 132 V78 C46 44, 134 44, 134 78 V132" fill="#fdfaf4" />
        <path d="M58 132 V82 C58 56, 122 56, 122 82 V132" fill="#dfca9f" fillOpacity="0.25" />
        <line x1="74" y1="54" x2="74" y2="74" />
        <path d="M68 74 H80 L78 88 H70 Z" fill="#b89146" fillOpacity="0.55" />
        <line x1="106" y1="54" x2="106" y2="74" />
        <path d="M100 74 H112 L110 88 H102 Z" fill="#5e1722" fillOpacity="0.45" />
        <path
          d="M90 108 C90 108, 81 101, 81 95 C81 91.5, 84.5 89.5, 87.5 91.5 C88.8 92.4, 90 94, 90 94 C90 94, 91.2 92.4, 92.5 91.5 C95.5 89.5, 99 91.5, 99 95 C99 101, 90 108, 90 108 Z"
          fill="#5e1722"
          fillOpacity="0.75"
          stroke="none"
        />
      </g>
    </svg>
  );
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [coverPhase, setCoverPhase] = useState('idle'); // 'idle' | 'joining' | 'exiting'
  const [isPlaying, setIsPlaying] = useState(false);

  const [countdown, setCountdown] = useState(getTimeRemaining);
  const [modalOpen, setModalOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState('');
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);

  // Live countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Scroll-triggered reveal animations after cover opens
  useEffect(() => {
    if (!isOpened) return undefined;

    const elements = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpened]);

  // Modal Escape & body scroll lock
  useEffect(() => {
    if (!modalOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  // Cleanup audio fade interval on unmount
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    audio.volume = 0.08;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
          let vol = 0.08;
          fadeTimerRef.current = setInterval(() => {
            vol = Math.min(0.75, vol + 0.07);
            if (audioRef.current) audioRef.current.volume = vol;
            if (vol >= 0.75) {
              clearInterval(fadeTimerRef.current);
              fadeTimerRef.current = null;
            }
          }, 120);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
      audio.volume = 0.75;
    }
  };

  const handleOpenInvitation = () => {
    if (coverPhase !== 'idle' || isOpened) return;
    setCoverPhase('joining');
    startMusic();

    setTimeout(() => {
      setCoverPhase('exiting');
    }, 1750);

    setTimeout(() => {
      setIsOpened(true);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 2400);
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      if (fadeTimerRef.current) {
        clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      audio.pause();
      setIsPlaying(false);
    } else {
      startMusic();
    }
  };

  const handleDownloadIcs = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Shabeen & Sukaina Wedding//EN',
      'BEGIN:VEVENT',
      'UID:shabeen-sukaina-20270101@wedding',
      'DTSTAMP:20261226T090000Z',
      'DTSTART:20270101T110000Z',
      'DTEND:20270101T153000Z',
      'SUMMARY:Wedding of Ahammed Shabeen CH & Hafsath Sukaina MA',
      'DESCRIPTION:Nikah at 4:30 PM (After Asar Namaz) followed by Reception (6:00 PM to 9:00 PM). Hijri Date: 23 Rajab 1448.',
      'LOCATION:CH House (Kovval), Chemnad, Kasaragod',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Shabeen-Sukaina-Wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShareInvite = async () => {
    const shareData = {
      title: 'Shabeen & Sukaina — Wedding Invitation',
      text: 'These kids are getting married! Join us for the wedding of Ahammed Shabeen CH & Hafsath Sukaina MA on Friday, January 01, 2027 at CH House (Kovval), Chemnad.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      setShareFeedback('Invitation link copied to clipboard!');
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <>
      {/* User's Wedding Theme Audio */}
      <audio ref={audioRef} src="/assets/wedding-theme.mp3" loop preload="auto" />

      {/* Ambient Dreamy Falling Hearts Background Layer */}
      <div className="page-bg" aria-hidden="true" />
      <div className="ambient-layer" aria-hidden="true">
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        {FALLING_HEARTS.map((heart, idx) => (
          <span
            key={`heart-${idx}`}
            className={`falling-heart tint-${heart.tint}`}
            style={{
              left: heart.left,
              fontSize: `${heart.size}px`,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
            }}
          >
            &hearts;
          </span>
        ))}
      </div>

      {/* ==================== 01. OPENING COVER SCREEN ==================== */}
      {!isOpened && (
        <div
          className={`opening-cover${coverPhase === 'joining' ? ' is-joining' : ''}${coverPhase === 'exiting' ? ' is-joining is-exiting' : ''}`}
        >
          <div className="cover-card">
            <p className="bismillah-arabic cover-bismillah" lang="ar" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <h1 className="cover-headline">
              These Kids Are
              <br />
              <span className="hero-script-accent">Getting Married</span>
            </h1>

            <div className="cover-together-stage">
              <span className="cover-together-heart" aria-hidden="true">&hearts;</span>
              <img
                src="/assets/groom-kid-cover.png"
                alt="Shabeen holding his childhood photograph"
                className="cover-person cover-groom"
              />
              <img
                src="/assets/bride-kid-cover.png"
                alt="Sukaina holding her childhood photograph"
                className="cover-person cover-bride"
              />
            </div>

            <p className="cover-names">Shabeen &amp; Sukaina</p>
            <p className="cover-date">01 &middot; 01 &middot; 2027</p>

            <button
              type="button"
              className="cover-enter-prompt"
              onClick={handleOpenInvitation}
              disabled={coverPhase !== 'idle'}
            >
              <span className="seal-dot" aria-hidden="true" />
              <span>{coverPhase === 'idle' ? 'Open Invitation' : 'Opening...'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ==================== MAIN INVITATION EXPERIENCE (NO NAVBAR) ==================== */}
      {isOpened && (
        <main className="invitation-main" id="top">
          {/* 02. SAVE THE DATE SECTION */}
          <section className="hero-section reveal-section is-visible" id="save-the-date">
            <div className="hero-arch-frame">
              <p className="bismillah-arabic" lang="ar" dir="rtl">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p className="hero-kicker">Save The Date &middot; Wedding Announcement</p>

              <h1 className="couple-names-display">
                Shabeen <span className="script-amp">&amp;</span> Sukaina
              </h1>

              <p className="hero-subline">
                These kids are getting married &mdash; from little childhood snapshots to forever together
              </p>

              {/* Calendar-inspired Date Display */}
              <div className="save-date-calendar">
                <div className="cal-header">January 2027</div>
                <div className="cal-body">
                  <span className="cal-weekday">Friday</span>
                  <span className="cal-day">01</span>
                  <span className="cal-time">04:30 PM &middot; 23 Rajab 1448</span>
                </div>
              </div>

              {/* Couple Bouquet Photograph */}
              <div className="hero-illustration-wrap">
                <div className="hero-stage">
                  <img
                    src="/assets/couple-portrait.png"
                    alt="Illustrated portrait of Ahammed Shabeen CH and Hafsath Sukaina MA holding a bouquet of red roses"
                    className="hero-img-bouquet"
                  />
                </div>
              </div>

              {/* Live Countdown */}
              <p className="countdown-heading">Until We Say Qubool</p>
              <div className="countdown-grid" aria-label="Countdown to the Nikah">
                <div className="countdown-item">
                  <span className="countdown-num">{countdown.days}</span>
                  <span className="countdown-label">Days</span>
                </div>
                <div className="countdown-item">
                  <span className="countdown-num">{countdown.hours}</span>
                  <span className="countdown-label">Hours</span>
                </div>
                <div className="countdown-item">
                  <span className="countdown-num">{countdown.mins}</span>
                  <span className="countdown-label">Minutes</span>
                </div>
                <div className="countdown-item">
                  <span className="countdown-num">{countdown.secs}</span>
                  <span className="countdown-label">Seconds</span>
                </div>
              </div>

              {/* Minimal Add to Calendar */}
              <div className="hero-actions">
                <a
                  href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+of+Ahammed+Shabeen+CH+%26+Hafsath+Sukaina+MA&dates=20270101T110000Z/20270101T153000Z&details=Nikah+after+Asar+Namaz+(4:30+PM)+followed+by+Reception+(6:00+PM+-+9:00+PM).+Hijri+Date:+23+Rajab+1448.&location=CH+House+(Kovval),+Chemnad,+Kasaragod"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Add to Calendar
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleDownloadIcs}
                >
                  Download .ics
                </button>
              </div>

              <a href="#invitation" className="scroll-cue" aria-label="Scroll to wedding invitation">
                <span>Scroll to Invitation</span>
                <span className="scroll-arrow" aria-hidden="true">&darr;</span>
              </a>
            </div>
          </section>

          {/* 03. FORMAL WEDDING INVITATION */}
          <section className="section-wrap reveal-section" id="invitation">
            <div className="invitation-card-panel">
              <div className="arch-divider">
                <span className="diamond" />
              </div>

              <p className="bismillah-trans">
                In the name of Allah, the most beneficent and the most merciful.
              </p>

              <div className="hosts-block">
                <h2 className="hosts-names">Mr. Rafeek CH &amp; Mrs. Sumayya KP</h2>
                <p className="hosts-address">CH House (Kovval), Chemnad</p>
              </div>

              <div className="arch-divider short">
                <span className="diamond" />
              </div>

              <p className="invite-prose">
                With immense joy, we warmly invite you and your family to join us in
                celebrating the wedding of our beloved son.
              </p>

              <div className="formal-couple">
                <div className="formal-person">
                  <h3 className="formal-name-script">Ahammed Shabeen CH</h3>
                  <p className="formal-lineage">
                    Grand S/o Late CH Ahammed &amp; KP Ahammed Haji
                  </p>
                </div>
                <div className="formal-amp">&amp;</div>
                <div className="formal-person">
                  <h3 className="formal-name-script">Hafsath Sukaina MA</h3>
                  <p className="formal-lineage">
                    D/o Abdul Rahiman MH &amp; Ramla TP
                    <br />
                    Masthikund House, Edneer, Kasargod
                  </p>
                </div>
              </div>

              <div className="card-preview-cta">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setModalOpen(true)}
                >
                  View Official Invitation Card
                </button>
              </div>
            </div>
          </section>

          {/* 04. THE COUPLE (THEN & NOW) */}
          <section className="section-wrap reveal-section" id="couple">
            <div className="section-heading">
              <span className="eyebrow">The Bride &amp; Groom</span>
              <h2>Two Families, One Beautiful Journey</h2>
            </div>

            <div className="couple-grid">
              <article className="person-card">
                <div className="person-frame">
                  <img
                    src="/assets/groom-portrait.jpg"
                    alt="Portrait of Ahammed Shabeen CH"
                    className="person-portrait"
                  />
                </div>
                <div className="person-info">
                  <span className="role-badge">The Groom</span>
                  <h3>Ahammed Shabeen CH</h3>
                  <p className="family-detail">
                    S/o Mr. Rafeek CH &amp; Mrs. Sumayya KP
                    <br />
                    Grand S/o Late CH Ahammed &amp; KP Ahammed Haji
                    <br />
                    <strong>CH House (Kovval), Chemnad</strong>
                  </p>
                </div>
              </article>

              <article className="person-card">
                <div className="person-frame bride-bg">
                  <img
                    src="/assets/bride-portrait.png"
                    alt="Portrait of Hafsath Sukaina MA"
                    className="person-portrait"
                  />
                </div>
                <div className="person-info">
                  <span className="role-badge">The Bride</span>
                  <h3>Hafsath Sukaina MA</h3>
                  <p className="family-detail">
                    D/o Abdul Rahiman MH &amp; Ramla TP
                    <br />
                    <strong>Masthikund House, Edneer, Kasargod</strong>
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* 05. WEDDING SCHEDULE */}
          <section className="section-wrap reveal-section" id="schedule">
            <div className="section-heading">
              <span className="eyebrow">When &amp; Where</span>
              <h2>Wedding Ceremony &amp; Reception</h2>
            </div>

            <div className="date-banner">
              <div className="date-col">
                <span className="date-meta">Day</span>
                <strong className="date-val">Friday</strong>
              </div>
              <div className="date-divider" aria-hidden="true" />
              <div className="date-col date-center">
                <span className="date-month">January</span>
                <strong className="date-day">01</strong>
                <span className="date-year">2027</span>
              </div>
              <div className="date-divider" aria-hidden="true" />
              <div className="date-col">
                <span className="date-meta">Time</span>
                <strong className="date-val">At 04:30 PM</strong>
              </div>
            </div>

            <div className="hijri-pill">
              Hijri Date: <strong>23 Rajab 1448</strong>
            </div>

            <div className="events-grid">
              <div className="event-card">
                <div className="event-illus" aria-hidden="true">
                  <NikahIllustration />
                </div>
                <h3>Nikah</h3>
                <p className="event-time">04:30 PM &middot; After Asar Namaz</p>
                <p className="event-place">
                  <strong>At Groom&apos;s Residence</strong>
                  <br />
                  CH House (Kovval), Chemnad
                </p>
              </div>

              <div className="event-card">
                <div className="event-illus" aria-hidden="true">
                  <ReceptionIllustration />
                </div>
                <h3>Reception</h3>
                <p className="event-time">6:00 PM to 9:00 PM</p>
                <p className="event-place">
                  <strong>At Groom&apos;s Residence</strong>
                  <br />
                  CH House (Kovval), Chemnad
                </p>
              </div>
            </div>
          </section>

          {/* 06. VENUE & DIRECTIONS TIMELINE SECTION */}
          <section className="section-wrap reveal-section" id="location">
            <div className="venue-timeline-wrap">
              <div className="venue-timeline-header">
                <span className="eyebrow">Find Your Way</span>
                <h2 className="venue-script-names">Shabeen &amp; Sukaina</h2>
                <p className="venue-spaced-date">01 . 01 . 2027 &middot; 23 Rajab 1448</p>
              </div>

              <div className="venue-s-curve-stage">
                {/* Connecting Dotted S-Curve SVG (Desktop/Tablet) */}
                <svg
                  className="venue-s-svg"
                  viewBox="0 0 560 360"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M272 86 L210 86 C85 86, 65 182, 275 182 C475 182, 465 278, 325 278 L286 278"
                    stroke="#b89146"
                    strokeOpacity="0.6"
                    strokeWidth="1.8"
                    strokeDasharray="5 7"
                    strokeLinecap="round"
                    className="venue-s-path"
                  />
                  <circle cx="272" cy="86" r="4.5" fill="#5e1722" />
                  <circle cx="286" cy="278" r="4.5" fill="#5e1722" />
                </svg>

                {/* Row 1: Nikah (Illustration Left, Details Right) */}
                <div className="venue-row venue-row-top">
                  <div className="venue-illus-box">
                    <NikahIllustration />
                  </div>

                  <div className="venue-detail-box align-left">
                    <span className="venue-time-script">04:30 PM</span>
                    <h3 className="venue-event-name">Nikah</h3>
                    <p className="venue-event-addr">
                      After Asar Namaz
                      <br />
                      CH House (Kovval), Chemnad
                      <br />
                      Kasaragod, Kerala
                    </p>
                  </div>
                </div>

                {/* Row 2: Reception (Details Left, Illustration Right) */}
                <div className="venue-row venue-row-bottom">
                  <div className="venue-detail-box align-right">
                    <span className="venue-time-script">06:00 PM &ndash; 09:00 PM</span>
                    <h3 className="venue-event-name">Reception</h3>
                    <p className="venue-event-addr">
                      Groom&apos;s Residence
                      <br />
                      CH House (Kovval), Chemnad
                      <br />
                      Kasaragod, Kerala
                    </p>
                  </div>

                  <div className="venue-illus-box">
                    <ReceptionIllustration />
                  </div>
                </div>
              </div>

              <div className="venue-footer-cta">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Kovval+Chemnad+Kasaragod+Kerala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary venue-directions-btn"
                >
                  <span>Get Directions</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </section>

          {/* 07. THANK YOU PAGE SECTION */}
          <section className="section-wrap reveal-section" id="thank-you">
            <div className="thank-you-panel">
              <div className="arch-divider">
                <span className="diamond" />
              </div>

              <span className="eyebrow">With Gratitude</span>
              <h2 className="thank-you-title">Thank You</h2>

              <p className="thank-you-prose">
                Thank you for being a cherished part of our lives and for celebrating
                this blessed beginning with us. Your love, presence, and heartfelt
                duas mean more to us than words can ever express.
              </p>

              <div className="thank-you-illustration">
                <img
                  src="/assets/couple-thankyou.png"
                  alt="Illustrated portrait of Shabeen and Sukaina walking together"
                />
              </div>

              <p className="thank-you-signoff">
                With love &amp; prayers,
                <br />
                <span className="thank-you-names">Shabeen &amp; Sukaina</span>
              </p>

              <p className="thank-you-families">
                Mr. Rafeek CH &amp; Mrs. Sumayya KP &middot; Abdul Rahiman MH &amp; Ramla TP
              </p>

              <div className="thank-you-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleShareInvite}
                >
                  Share Invitation
                </button>
                {shareFeedback && (
                  <p className="form-note" role="status" aria-live="polite">
                    {shareFeedback}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* 08. FOOTER */}
          <footer className="site-footer reveal-section">
            <p className="footer-arabic" lang="ar" dir="rtl">
              بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
            </p>
            <p className="footer-names">
              Ahammed Shabeen CH &amp; Hafsath Sukaina MA &middot; January 01, 2027
            </p>
            <p className="footer-venue">CH House (Kovval), Chemnad, Kasaragod</p>
          </footer>
        </main>
      )}

      {/* Floating Music Toggle Button (appears once invitation is opened) */}
      {isOpened && (
        <button
          type="button"
          className={`music-fab${isPlaying ? ' is-playing' : ''}`}
          onClick={handleToggleMusic}
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
          title={isPlaying ? 'Mute music' : 'Play music'}
        >
          <span className="music-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="music-label">{isPlaying ? 'Music On' : 'Muted'}</span>
        </button>
      )}

      {/* Official Invitation Card Lightbox Modal */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="modal-content">
            <div className="modal-header">
              <h3 id="modalTitle">Official Wedding Invitation Card</h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              <img
                src="/assets/invitation-card.jpg"
                alt="Official wedding invitation card for Ahammed Shabeen CH and Hafsath Sukaina MA"
              />
            </div>
            <div className="modal-footer">
              <a
                href="/assets/invitation-card.jpg"
                download="Shabeen-Sukaina-Wedding-Card.jpg"
                className="btn-primary"
              >
                Download Card Image
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
