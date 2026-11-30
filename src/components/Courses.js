import React, { useEffect, useMemo, useState } from 'react';
import {
  PiSparkle,
  PiHeart,
  PiStar,
  PiLightning,
  PiCalendar,
  PiChatCircleText,
  PiArrowRight,
  PiCopy,
  PiCheck,
  PiCreditCard,
  PiDeviceMobile,
  PiTelegramLogo,
  PiLock,
  PiTag,
} from 'react-icons/pi';
import './Courses.scss';

const Courses = () => {
  const TELEGRAM = 'https://t.me/myroslavarudenko';
  const startDateText = '26 жовтня';
  const HOST_IMAGE = '/Mira.jpg';

  const [copiedKey, setCopiedKey] = useState('');
  const [timeLeft, setTimeLeft] = useState({ d: '00', h: '00', m: '00', s: '00' });

  const banks = useMemo(
    () => ({
      mono: { name: 'Моно Банк', card: '4441114440819884' },
      privat: { name: 'Приват Банк', card: '5457082279380245' },
    }),
    []
  );

  const formatCard = (c) => c.replace(/\s+/g, '').replace(/(.{4})/g, '$1 ').trim();

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  useEffect(() => {
    const nextPriceRise = () => {
      const now = new Date();
      const day = now.getDay();
      const diff = (7 - day) % 7;
      const target = new Date(now);
      target.setDate(now.getDate() + (diff === 0 ? 7 : diff));
      target.setHours(23, 59, 59, 999);
      return target;
    };

    const updateTimer = () => {
      const target = nextPriceRise().getTime();
      let delta = Math.max(0, target - Date.now());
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
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="c2-page lm-shell">
      <section className="c2-hero">
        <div className="c2-hero-copy">
          <span className="lm-kicker">
            <PiSparkle size={14} /> 12 ДНІВ АКТИВАЦІЇ ГРОШОВОГО ПОТОКУ
          </span>
          <h1>Оргазм грошей</h1>
          <p className="c2-lead">
            Тілесні практики, трансформаційні квантові медитації у стилі Delta Vortex та спеціальні дії, які ведуть до створення більших сум грошей.
          </p>

          <ul className="c2-bullets">
            <li>Практики на прийняття, вдячність і рух грошей</li>
            <li>Вправи з інтимними м'язами та грошові коди</li>
          </ul>

          <div className="c2-meta-row">
            <span><PiCalendar size={16} /> Старт: <strong>{startDateText}</strong></span>
            <span><PiChatCircleText size={16} /> Формат: <strong>Telegram-челендж</strong></span>
          </div>

          <div className="c2-hero-cta">
            <a href="#payment" className="lm-btn-primary">
              Увійти в потік грошей <PiArrowRight size={17} />
            </a>
          </div>
        </div>

        <div className="c2-hero-portrait">
          <img src={HOST_IMAGE} alt="Мирослава Руденко" width={720} height={900} decoding="async" />
        </div>
      </section>

      <section className="c2-timer-box">
        <p className="c2-timer-label">Вартість зростає щотижня</p>
        <div className="c2-timer-grid">
          {[
            ['d', 'дн'],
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
      </section>

      <section className="c2-section">
        <h2>Ваше тіло головний магніт для грошей</h2>
        <div className="c2-program-grid">
          <article className="c2-day-card">
            <PiHeart size={20} className="c2-day-icon" />
            <h3>Ваше тіло магніт для грошей</h3>
            <p>Стан, в якому ви перебуваєте, визначає фінансовий потік. Навчимося керувати ним.</p>
          </article>
          <article className="c2-day-card">
            <PiLightning size={20} className="c2-day-icon" />
            <h3>Активація сексуальної енергії</h3>
            <p>Зняття блоків та запуск потоку отримання через роботу з тілом.</p>
          </article>
          <article className="c2-day-card">
            <PiStar size={20} className="c2-day-icon" />
            <h3>Грошові коди в практики</h3>
            <p>Інтеграція кодів, завдяки яким створите потрібні суми грошей.</p>
          </article>
        </div>
      </section>

      <section id="payment" className="c2-section c2-payment">
        <div className="c2-pay-head-block">
          <h2>Приєднатися до челенджу</h2>
          <p>Оберіть зручний банк для оплати. Після переказу скиньте, будь ласка, скрін у Telegram.</p>
          <div className="c2-price-pill">
            <PiTag size={16} />
            <span>Спеціальна ціна: <s className="c1-old-price">2500 ₴</s> <strong>1111 ₴</strong></span>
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
              <span className="c2-pay-sum">1111 ₴</span>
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

      {copiedKey && (
        <div className="c2-toast" role="status" aria-live="polite">
          <PiCheck size={15} />
          <span>Скопійовано</span>
        </div>
      )}
    </main>
  );
};

export default Courses;
