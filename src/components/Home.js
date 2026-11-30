import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PiHeart,
  PiSparkle,
  PiLightning,
  PiShieldCheck,
  PiSunDim,
  PiCaretDown,
  PiQuotes,
  PiStarFill,
  PiBookOpen,
  PiChatCircleText,
  PiInstagramLogo,
  PiArrowUpRight,
  PiX,
  PiUsersThree,
  PiCertificate,
} from 'react-icons/pi';
import './Home.scss';

const SERVICES_DATA = [
  {
    id: 'fitness',
    name: 'Інтимний фітнес',
    icon: PiHeart,
    shortDesc: "Пробудження чуттєвості, здоров'я та впевненості.",
    fullDesc:
      "Комплексні тренування для зміцнення інтимних м'язів, покращення сексуального життя та жіночого здоров'я. Відкрийте нові грані задоволення та контролю над своїм тілом.",
  },
  {
    id: 'sexology',
    name: 'Сексолог',
    icon: PiSparkle,
    shortDesc: 'Гармонія у стосунках та з собою.',
    fullDesc:
      'Консультації для вирішення особистих та парних питань сексуального характеру. Допомагаю знайти гармонію, зрозуміти себе та партнера, та побудувати щасливі стосунки.',
  },
  {
    id: 'energy',
    name: 'Енергопрактик',
    icon: PiLightning,
    shortDesc: 'Відновлення балансу та життєвої сили.',
    fullDesc:
      'Практики для роботи з енергетичним полем, зняття блоків, відновлення життєвої енергії та досягнення внутрішнього спокою. Дозвольте енергії текти вільно.',
  },
  {
    id: 'health',
    name: "Здоров'я",
    icon: PiShieldCheck,
    shortDesc: 'Турбота про тіло як храм душі.',
    fullDesc:
      'Цілісний підхід до фізичного благополуччя через масажні техніки, рекомендації щодо способу життя та практики, що зміцнюють тіло та дух.',
  },
  {
    id: 'beauty',
    name: 'Краса',
    icon: PiSunDim,
    shortDesc: 'Розкриття вашої природної привабливості.',
    fullDesc:
      'Процедури та практики, спрямовані на омолодження, покращення стану шкіри та розкриття вашої внутрішньої та зовнішньої краси. Сяйте зсередини.',
  },
];

const STATS = [
  { icon: PiHeart, value: '22', label: 'Роки глибокої практики та досвіду' },
  { icon: PiUsersThree, value: '5000+', label: 'Щасливих клієнток, що змінили життя' },
  { icon: PiCertificate, value: '30+', label: 'Сертифікатів та дипломів майстра' },
  { icon: PiStarFill, value: '5.0', label: 'Бездоганна репутація та відгуки' },
];

const TESTIMONIALS = [
  {
    id: 1,
    text: 'Після сесії з Мирославою я ніби народилася наново. Пішли блоки, про які я навіть не здогадувалася. Це значно більше, ніж масаж, це справжнє зцілення душі та тіла! Відчуваю легкість та неймовірний прилив енергії.',
  },
  {
    id: 2,
    text: "Ніколи не думала, що моє тіло здатне на такі яскраві відчуття. Курс з інтимного фітнесу це найкраща інвестиція в себе та свої стосунки. Мирослава справжній професіонал і дуже чутлива людина.",
  },
  {
    id: 3,
    text: "Дельта Вортекс це щось космічне! Таких глибоких трансформацій я не відчувала ніде. Мирослава майстерно веде через процес, і результати просто вражають. Знайшла нову роботу і гармонію в сім'ї!",
  },
];

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedService, setExpandedService] = useState('fitness');

  useEffect(() => {
    if (!isModalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isModalOpen]);

  return (
    <>
      <main className="lm-home">
        <section className="lm-hero lm-shell">
          <div className="lm-hero-portrait">
            <img
              src="/me-opt.jpg"
              alt="Мирослава Руденко - експерт з жіночого здоров'я та енергопрактик"
              width={640}
              height={800}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="lm-hero-copy">
            <span className="lm-kicker">LаMirage Studio</span>
            <h1 className="lm-hero-title">Мирослава Руденко</h1>
            <p className="lm-hero-subtitle">
              Творець простору любові, здоров'я та насолоди
            </p>
            <p className="lm-hero-promise">
              Я тут, щоб допомогти тобі пробудити твою <strong>внутрішню силу</strong>, відновити зв'язок із тілом та відкрити безмежне джерело енергії та задоволення, що живе в тобі.
            </p>

            <div className="lm-hero-actions">
              <button
                type="button"
                className="lm-btn-primary"
                onClick={() => setIsModalOpen(true)}
              >
                Моя історія та місія
              </button>
              <Link to="/courses" className="lm-btn-ghost">
                Переглянути курси
                <PiArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section className="lm-section lm-shell">
          <div className="lm-section-head">
            <h2>Ключові напрямки</h2>
          </div>

          <div className="lm-disciplines">
            {SERVICES_DATA.map((service) => {
              const IconComp = service.icon;
              const isOpen = expandedService === service.id;
              return (
                <article key={service.id} className="lm-disc-item">
                  <button
                    type="button"
                    className="lm-disc-trigger"
                    onClick={() => setExpandedService(isOpen ? null : service.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="lm-disc-icon">
                      <IconComp size={20} />
                    </span>
                    <span className="lm-disc-head-text">
                      <strong>{service.name}</strong>
                      <span>{service.shortDesc}</span>
                    </span>
                    <PiCaretDown
                      size={18}
                      className={`lm-disc-caret ${isOpen ? 'open' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="lm-disc-body">
                      <p>{service.fullDesc}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="stats-section" className="lm-section lm-shell">
          <div className="lm-section-head">
            <h2>Практика в цифрах</h2>
          </div>

          <div className="lm-stats-row">
            {STATS.map((stat) => {
              const IconComp = stat.icon;
              return (
                <article key={stat.label} className="lm-stat-card">
                  <span className="lm-stat-icon">
                    <IconComp size={22} />
                  </span>
                  <strong className="lm-stat-value">{stat.value}</strong>
                  <p className="lm-stat-label">{stat.label}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="lm-section lm-shell">
          <div className="lm-section-head">
            <h2>Історії трансформацій клієнток</h2>
          </div>

          <div className="lm-reviews-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.id} className="lm-review-card">
                <div className="lm-review-top">
                  <PiQuotes size={22} className="lm-quote-icon" />
                  <div className="lm-stars" aria-label="Оцінка 5 з 5">
                    {[...Array(5)].map((_, idx) => (
                      <PiStarFill key={idx} size={14} />
                    ))}
                  </div>
                </div>
                <p className="lm-review-text">"{item.text}"</p>
              </article>
            ))}
          </div>

          <p className="lm-review-cta">
            Маєте свою історію перевтілення?{' '}
            <Link to="/contact">Поділіться нею зі мною</Link>
          </p>
        </section>

        <section className="lm-section lm-shell">
          <div className="lm-section-head">
            <h2>Зроби крок до нової себе</h2>
          </div>

          <div className="lm-pathways-grid">
            <article className="lm-pathway-card">
              <span className="lm-pathway-icon">
                <PiBookOpen size={22} />
              </span>
              <h3>Авторські курси та програми</h3>
              <p>
                Глибокі онлайн-програми, де крок за кроком ви розкриєте жіночність, сексуальність та внутрішнє здоров'я через авторські методики.
              </p>
              <Link to="/courses" className="lm-pathway-link">
                Дізнатися більше про курси <PiArrowUpRight size={16} />
              </Link>
            </article>

            <article className="lm-pathway-card">
              <span className="lm-pathway-icon">
                <PiChatCircleText size={22} />
              </span>
              <h3>Особиста консультація</h3>
              <p>
                Індивідуальна робота, глибоке занурення та персональний супровід. Запишіться на консультацію або сеанс, щоб знайти шлях до ваших цілей.
              </p>
              <Link to="/contact" className="lm-pathway-link">
                Записатися на консультацію <PiArrowUpRight size={16} />
              </Link>
            </article>

            <article className="lm-pathway-card">
              <span className="lm-pathway-icon">
                <PiInstagramLogo size={22} />
              </span>
              <h3>Енергія щодня в Instagram</h3>
              <p>
                Слідкуйте за новинами студії, живими ефірами та практиками про те, як внутрішній стан формує вашу реальність.
              </p>
              <a
                href="https://www.instagram.com/lamirage_studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="lm-pathway-link"
              >
                Перейти в Instagram <PiArrowUpRight size={16} />
              </a>
            </article>
          </div>
        </section>
      </main>

      {isModalOpen && (
        <div
          className="lm-modal-scrim"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lm-mission-heading"
        >
          <div
            className="lm-modal-sheet"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lm-modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Закрити вікно"
            >
              <PiX size={20} />
            </button>

            <div className="lm-modal-header">
              <img
                src="/me-opt.jpg"
                alt="Мирослава Руденко"
                width={92}
                height={115}
              />
              <div>
                <span className="lm-kicker">МАСАЖ · ІМБІЛДІНГ · ЕНЕРГОПРАКТИКИ</span>
                <h2 id="lm-mission-heading">Моя місія: ваше сяйво</h2>
                <p>
                  Понад 22 роки я досліджую та практикую методи зцілення тіла та духу, поєднуючи медичну освіту з роботою над енергетичним станом.
                </p>
              </div>
            </div>

            <div className="lm-modal-body">
              <blockquote className="lm-modal-quote">
                "Ти можеш довго працювати з психологією, писати афірмації, чекати змін. А можеш одного разу відчути, як твоє тіло відпускає, душа заспокоюється, і простір починає рухатись. Коли ти змінюєшся всередині, змінюється реальність навколо."
              </blockquote>

              <div className="lm-modal-block">
                <h3>Дельта Вортекс: живі трансформації</h3>
                <p>
                  Енергетична сесія на рівні тіла, поля та відчуттів. Допомагає відпустити застарілі емоційні блоки, повернути чутливість, зміцнити зв'язок із собою та відкрити потік достатку.
                </p>
              </div>

              <div className="lm-modal-block">
                <h3>Божественне вирівнювання</h3>
                <p>
                  Безконтактна гармонізація на фізичному, емоційному та духовному рівнях. Рекомендована при хронічній втомі, напруженні в спині та пошуку внутрішньої опори.
                </p>
              </div>

              <div className="lm-modal-block">
                <h3>MTVSS: клітинне оновлення</h3>
                <p>
                  Тілесний процес системи Access Consciousness, що через м'який дотик активує природні механізми самовідновлення та підтримує імунну систему.
                </p>
              </div>

              <div className="lm-modal-foot">
                <a
                  href="https://www.instagram.com/lamirage_studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lm-btn-primary"
                >
                  <PiInstagramLogo size={18} />
                  Більше в Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
