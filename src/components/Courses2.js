import React, { useEffect, useMemo, useState } from 'react';
import {
  PiSparkle,
  PiCalendar,
  PiTag,
  PiArrowRight,
  PiCopy,
  PiCheck,
  PiCreditCard,
  PiDeviceMobile,
  PiTelegramLogo,
  PiLock,
  PiHeart,
  PiLightning,
  PiCompass,
  PiCoins,
  PiMagnifyingGlass,
  PiWind,
  PiWaves,
  PiSunDim,
  PiFlame,
  PiCaretDown,
} from 'react-icons/pi';
import './Courses2.scss';

const TARGET_DATE = new Date(2026, 3, 18, 0, 0, 0);

const getPhase = () => {
  const now = new Date();
  if (now >= new Date(2026, 3, 18)) return 'started';
  if (now >= new Date(2026, 3, 12)) return 'last-chance';
  return 'pre-start';
};

const painPoints = [
  { icon: PiHeart, text: 'ти не відчуваєш лібідо' },
  { icon: PiLightning, text: 'ти втомлена і без енергії' },
  { icon: PiCompass, text: 'хочеш знову хотіти (жити, відчувати, реалізовуватись)' },
  { icon: PiCoins, text: 'хочеш більше грошей, але немає ресурсу' },
];

const results = [
  'відновиш контакт з тілом',
  'пробудиш чутливість',
  'активуєш сексуальну енергію',
  'навчишся направляти її в бажання і гроші',
];

const courseFormat = [
  'практики для тіла',
  "робота з інтимними м'язами",
  'енергетичні активації',
  'квантові практики',
  'медитації',
];

const program = [
  { day: 1, icon: PiMagnifyingGlass, title: 'Сканування тіла', desc: 'Знаходимо де «вимкнулась» енергія. Дихальна практика для пробудження.' },
  { day: 2, icon: PiWind, title: 'Тіло та дихання', desc: 'Активація через тілесні практики. Повертаємо тепло та потік у тіло.' },
  { day: 3, icon: PiSparkle, title: 'Інтимна сила', desc: "Практики з інтимними м'язами. Легко, але з глибиною." },
  { day: 4, icon: PiCoins, title: 'Знайомство зі своєю сексуальністю', desc: 'Тілесні та енергетичні практики на прийняття власної природи.' },
  { day: 5, icon: PiWaves, title: 'Внутрішній магнітизм', desc: 'Включаємо «магніт» для грошей, можливостей та потрібних людей.' },
  { day: 6, icon: PiSunDim, title: 'Насолода та довіра', desc: 'Відновлення смаку до життя. Стан потоку, розслаблення та розкриття.' },
  { day: 7, icon: PiFlame, title: 'Нова ти', desc: 'Інтеграція та активація нового стану. Закріплення ресурсу назавжди.' },
];

const faqs = [
  { q: 'Чи підійде мені, якщо я в стресі?', a: "Так. Курс якраз для тих, хто виснажений і потребує м'якого повернення до себе. Практики допоможуть зняти напругу та відновити ресурс." },
  { q: 'Скільки часу на день потрібно?', a: 'До 20-30 хвилин на день. Практики прості у виконанні, але глибокі за ефектом.' },
  { q: 'Це про секс?', a: 'Ні. Це про енергію, жіночу силу та гроші. Сексуальна енергія це твій ресурс, а не лише щось інтимне.' },
];

const Courses2 = () => {
  const TELEGRAM = 'https://t.me/myroslavarudenko';
  const HOST_IMAGE = '/Mira.jpg';

  const [copiedKey, setCopiedKey] = useState('');
  const [timeLeft, setTimeLeft] = useState({ d: '00', h: '00', m: '00', s: '00' });
  const [openFaq, setOpenFaq] = useState(0);

  const banks = useMemo(() => ({
    mono: { name: 'Моно Банк', card: '4441114440819884' },
    privat: { name: 'Приват Банк', card: '5457082549486335' },
  }), []);

  const formatCard = (c) => c.replace(/\s+/g, '').replace(/(.{4})/g, '$1 ').trim();

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  useEffect(() => {
    const update = () => {
      let delta = Math.max(0, TARGET_DATE.getTime() - Date.now());
      const d = Math.floor(delta / 86400000); delta -= d * 86400000;
      const h = Math.floor(delta / 3600000); delta -= h * 3600000;
      const m = Math.floor(delta / 60000); delta -= m * 60000;
      const s = Math.floor(delta / 1000);
      setTimeLeft({
        d: String(d).padStart(2, '0'),
        h: String(h).padStart(2, '0'),
        m: String(m).padStart(2, '0'),
        s: String(s).padStart(2, '0'),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const phase = getPhase();

  return (
    <main className="c2-page lm-shell">
      <section className="c2-hero">
        <div className="c2-hero-copy">
          <span className="lm-kicker">
            <PiSparkle size={14} /> 7 ДНІВ АКТИВАЦІЇ
          </span>
          <h1>Код сексуальної енергії</h1>
          <p className="c2-lead">
            Ти не втратила себе. Ти просто відключилась від свого тіла і енергії.
          </p>

          <ul className="c2-bullets">
            <li>немає бажання</li>
            <li>немає сил</li>
            <li>життя ніби "на паузі"</li>
          </ul>

          <p className="c2-hook">Але це можна змінити.</p>

          <div className="c2-meta-row">
            <span><PiCalendar size={16} /> Старт: <strong>18 квітня</strong></span>
            <span><PiTag size={16} /> Вартість: <strong>455 грн</strong></span>
          </div>

          {phase === 'pre-start' && (
            <p className="c2-phase">Забронюйте місце за спеціальною ціною 455 грн до старту</p>
          )}
          {phase === 'last-chance' && (
            <p className="c2-phase c2-phase--urgent">Залишилося кілька місць. Починаємо вже в цю суботу!</p>
          )}
          {phase === 'started' && (
            <p className="c2-phase c2-phase--closed">Потік розпочато! Запис на наступний потік через Telegram.</p>
          )}

          <div className="c2-hero-cta">
            {phase !== 'started' ? (
              <a href="#c2-payment" className="lm-btn-primary">
                Активувати свою силу <PiArrowRight size={17} />
              </a>
            ) : (
              <a
                href={TELEGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="lm-btn-primary"
              >
                <PiTelegramLogo size={18} />
                Дізнатися про новий потік
              </a>
            )}
          </div>
        </div>

        <div className="c2-hero-portrait">
          <img
            src={HOST_IMAGE}
            alt="Мирослава Руденко"
            width={720}
            height={900}
            decoding="async"
          />
        </div>
      </section>

      {phase !== 'started' && (
        <section className="c2-timer-box">
          <p className="c2-timer-label">Твоя трансформація почнеться через:</p>
          <div className="c2-timer-grid">
            {[
              ['d', 'днів'],
              ['h', 'год'],
              ['m', 'хв'],
              ['s', 'с'],
            ].map(([k, lbl]) => (
              <div className="c2-tcell" key={k}>
                <strong>{timeLeft[k]}</strong>
                <span>{lbl}</span>
              </div>
            ))}
          </div>
          <p className="c2-proof">
            За останні 24 години приєдналося <strong>14 учасниць</strong>
          </p>
        </section>
      )}

      <section className="c2-section">
        <h2>Цей курс для тебе, якщо:</h2>
        <div className="c2-pain-grid">
          {painPoints.map((item) => {
            const IconComp = item.icon;
            return (
              <article className="c2-card" key={item.text}>
                <span className="c2-icon"><IconComp size={20} /></span>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="c2-section c2-split">
        <div>
          <h2>Що ти отримаєш за 7 днів</h2>
          <ul className="c2-list">
            {results.map((item) => (
              <li key={item}>
                <PiCheck size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="c2-quote-panel">
          <blockquote>
            «Ти не втратила бажання. Ти втратила контакт із собою.»
          </blockquote>
          <p>
            Ви не просто підіймете лібідо, а відкриєте доступ до своєї внутрішньої сили.
          </p>
        </div>
      </section>

      <section className="c2-section">
        <div className="c2-format-head">
          <h2>Як проходить курс</h2>
          <p>Без насилля. Через задоволення і контакт з собою.</p>
        </div>
        <ul className="c2-pills">
          {courseFormat.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="c2-section">
        <h2>Шлях повернення до себе за 7 днів</h2>
        <div className="c2-program-grid">
          {program.map((item) => {
            const IconComp = item.icon;
            return (
              <article className="c2-day-card" key={item.day}>
                <div className="c2-day-top">
                  <span className="c2-day-num">День {item.day}</span>
                  <IconComp size={18} className="c2-day-icon" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="c2-section c2-author-card">
        <img src={HOST_IMAGE} alt="Мирослава Руденко" width={140} height={175} loading="lazy" />
        <div>
          <h3>Мирослава Руденко</h3>
          <p>
            Практик тілесної терапії та жіночої енергії. Автор методики Delta Vortex, унікального поєднання тілесних практик та квантових медитацій. Допомагаю жінкам повертати тепло, потік та смак до життя, відкривати внутрішній ресурс і магніт для грошей та реалізації.
          </p>
        </div>
      </section>

      <section className="c2-section">
        <h2>Питання та відповіді</h2>
        <div className="c2-faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <article key={faq.q} className="c2-faq-item">
                <button
                  type="button"
                  className="c2-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <PiCaretDown size={17} className={isOpen ? 'open' : ''} />
                </button>
                {isOpen && <p className="c2-faq-ans">{faq.a}</p>}
              </article>
            );
          })}
        </div>
      </section>

      {phase !== 'started' && (
        <section id="c2-payment" className="c2-section c2-payment">
          <div className="c2-pay-head-block">
            <h2>Приєднатися до курсу</h2>
            <p>Оберіть зручний банк. Після оплати надішліть скрін у Telegram.</p>
            <div className="c2-price-pill">
              <PiTag size={16} />
              <span>Спеціальна ціна: <strong>455 ₴</strong></span>
            </div>
          </div>

          <div className="c2-pay-grid">
            {[
              { key: 'mono', Icon: PiDeviceMobile, label: 'Моно Банк' },
              { key: 'privat', Icon: PiCreditCard, label: 'Приват Банк' },
            ].map(({ key, Icon, label }) => (
              <article className="c2-pay-card" key={key}>
                <div className="c2-pay-title">
                  <Icon size={20} />
                  <strong>{label}</strong>
                </div>
                <div className="c2-card-row">
                  <span>{formatCard(banks[key].card)}</span>
                  <button
                    type="button"
                    className={`c2-copy-btn ${copiedKey === key ? 'copied' : ''}`}
                    onClick={() => handleCopy(key, banks[key].card)}
                    aria-label={`Скопіювати картку ${label}`}
                  >
                    {copiedKey === key ? <PiCheck size={16} /> : <PiCopy size={16} />}
                  </button>
                </div>
                <span className="c2-pay-sum">455 ₴</span>
              </article>
            ))}
          </div>

          <div className="c2-pay-actions">
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="lm-btn-primary"
            >
              <PiTelegramLogo size={18} />
              Надіслати скрін у Telegram
            </a>
            <span className="c2-secure-note">
              <PiLock size={14} /> Безпечна оплата, дані не зберігаються
            </span>
          </div>
        </section>
      )}

      {copiedKey && (
        <div className="c2-toast" role="status" aria-live="polite">
          <PiCheck size={15} />
          <span>Номер картки скопійовано</span>
        </div>
      )}
    </main>
  );
};

export default Courses2;
