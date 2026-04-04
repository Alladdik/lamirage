import React, { useEffect, useMemo, useState } from 'react';
import {
  Sparkles, Calendar, Tag, ArrowRight,
  Copy, Check, CreditCard, Smartphone, Send, Lock
} from 'lucide-react';
import './Courses2.scss';

const TARGET_DATE = new Date(2026, 3, 18, 0, 0, 0);

const getPhase = () => {
  const now = new Date();
  if (now >= new Date(2026, 3, 18)) return 'started';
  if (now >= new Date(2026, 3, 12)) return 'last-chance';
  return 'pre-start';
};

const painPoints = [
  { icon: '🌸', text: 'ти не відчуваєш лібідо' },
  { icon: '⚡', text: 'ти втомлена і без енергії' },
  { icon: '💫', text: 'хочеш знову хотіти (жити, відчувати, реалізовуватись)' },
  { icon: '💰', text: 'хочеш більше грошей, але немає ресурсу' },
];

const results = [
  'відновиш контакт з тілом',
  'пробудиш чутливість',
  'активуєш сексуальну енергію',
  'навчишся направляти її в бажання і гроші',
];

const courseFormat = [
  'практики для тіла',
  'робота з інтимними м\'язами',
  'енергетичні активації',
  'квантові практики',
  'медитації',
];

const program = [
  { day: 1, icon: '🔍', title: 'Сканування тіла', desc: 'Знаходимо де «вимкнулась» енергія. Дихальна практика для пробудження.' },
  { day: 2, icon: '💨', title: 'Тіло та дихання', desc: 'Активація через тілесні практики. Повертаємо тепло та потік у тіло.' },
  { day: 3, icon: '✨', title: 'Інтимна сила', desc: 'Практикі з інтимними м\'язами. Легко, але з глибиною.' },
  { day: 4, icon: '💰', title: 'Знайомство зі своєю сексуальністю', desc: 'Практикі' },
  { day: 5, icon: '🌊', title: 'Внутрішній магнітизм', desc: 'Включаємо «магніт» для грошей, можливостей та потрібних людей.' },
  { day: 6, icon: '🌸', title: 'Насолода та довіра', desc: 'Відновлення смаку до життя. Стан потоку, розслаблення та розкриття.' },
  { day: 7, icon: '🔥', title: 'Нова ти', desc: 'Інтеграція та активація нового стану. Закріплення ресурсу назавжди.' },
];

const faqs = [
  { q: 'Чи підійде мені, якщо я в стресі?', a: 'Так. Курс якраз для тих, хто виснажений і потребує м\'якого повернення до себе. Практики допоможуть зняти напругу та відновити ресурс.' },
  { q: 'Скільки часу на день потрібно?', a: 'До 20-30 хвилин на день. Практики прості у виконанні, але глибокі за ефектом.' },
  { q: 'Це про секс?', a: 'Ні. Це про енергію, жіночу силу та гроші. Сексуальна енергія - це твій ресурс, а не лише щось інтимне.' },
];

const Courses2 = () => {
  const TELEGRAM = 'https://t.me/myroslavarudenko';
  const HOST_IMAGE = '/Mira.jpg';

  const [copiedKey, setCopiedKey] = useState('');
  const [timeLeft, setTimeLeft] = useState({ d: '00', h: '00', m: '00', s: '00' });
  const [openFaq, setOpenFaq] = useState(null);

  const banks = useMemo(() => ({
    mono:   { name: 'Моно Банк',   card: '4441114440819884' },
    privat: { name: 'Приват Банк', card: '5457082549486335' },
  }), []);

  const formatCard = (c) => c.replace(/\s+/g, '').replace(/(.{4})/g, '$1 ').trim();

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1500);
    } catch {}
  };

  useEffect(() => {
    const update = () => {
      let delta = Math.max(0, TARGET_DATE.getTime() - Date.now());
      const d = Math.floor(delta / 86400000); delta -= d * 86400000;
      const h = Math.floor(delta / 3600000);  delta -= h * 3600000;
      const m = Math.floor(delta / 60000);    delta -= m * 60000;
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
    <div className="c2">

      {/* ───── HERO ───── */}
      <section className="c2__hero">
        <div className="c2__hero-inner">
          <div className="c2__hero-content">
            <div className="c2__badge">
              <Sparkles size={13} />
              <span>7 днів активації</span>
            </div>

            <h1 className="c2__h1">
              Код сексуальної<br />енергії
            </h1>

            <p className="c2__lead">
              Ти не втратила себе.<br />
              Ти просто відключилась від свого тіла і енергії.
            </p>

            <ul className="c2__hero-bullets">
              <li>- немає бажання</li>
              <li>- немає сил</li>
              <li>- життя ніби "на паузі"</li>
            </ul>

            <p className="c2__hero-hook">Але це можна змінити.</p>

            <div className="c2__meta">
              <span className="c2__meta-item">
                <Calendar size={15} /> Старт: <b>18 квітня</b>
              </span>
              <span className="c2__meta-item">
                <Tag size={15} /> Вартість: <b>455 грн</b>
              </span>
            </div>

            {phase === 'pre-start' && (
              <p className="c2__phase">
                Забронюйте місце за спеціальною ціною 455 грн до старту
              </p>
            )}
            {phase === 'last-chance' && (
              <p className="c2__phase c2__phase--urgent">
                Залишилося кілька місць. Починаємо вже в цю суботу!
              </p>
            )}
            {phase === 'started' && (
              <p className="c2__phase c2__phase--closed">
                Ми розпочали! Реєстрацію закрито
              </p>
            )}

            {phase !== 'started' && (
              <a href="#c2-payment" className="c2__btn c2__btn--cta">
                Активувати свою силу <ArrowRight size={17} />
              </a>
            )}
          </div>

          <div className="c2__hero-visual">
            <div className="c2__hero-glow" />
            <div className="c2__hero-img">
              <img src={HOST_IMAGE} alt="Мирослава Руденко" />
            </div>
          </div>
        </div>
      </section>

      {/* ───── TIMER ───── */}
      {phase !== 'started' && (
        <section className="c2__timer-wrap">
          <p className="c2__timer-label">Твоя трансформація почнеться через:</p>
          <div className="c2__timer">
            {[['d','днів'],['h','год'],['m','хв'],['s','с']].map(([k, lbl], i) => (
              <React.Fragment key={k}>
                {i > 0 && <span className="c2__tsep">:</span>}
                <div className="c2__tbox">
                  <span>{timeLeft[k]}</span>
                  <small>{lbl}</small>
                </div>
              </React.Fragment>
            ))}
          </div>
          <p className="c2__social-proof">
            За останні 24 години приєдналося <strong>14 учасниць</strong>
          </p>
        </section>
      )}

      {/* ───── ДЛЯ КОГО ───── */}
      <section className="c2__pain">
        <div className="c2__container">
          <h2 className="c2__section-title">Цей курс для тебе, якщо:</h2>
          <div className="c2__pain-grid">
            {painPoints.map((p, i) => (
              <div className="c2__pain-card" key={i}>
                <div className="c2__pain-icon">{p.icon}</div>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── ЩО ТИ ОТРИМАЄШ ───── */}
      <section className="c2__results">
        <div className="c2__container">
          <h2 className="c2__section-title">💎 Що ти отримаєш</h2>
          <p className="c2__section-sub">За 7 днів ти:</p>
          <ul className="c2__results-list">
            {results.map((item, i) => (
              <li key={i}>
                <span className="c2__results-dot">✦</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── QUOTE BLOCK ───── */}
      <section className="c2__quote">
        <div className="c2__container">
          <blockquote>
            «Ти не втратила бажання.<br />
            Ти втратила контакт із собою.»
          </blockquote>
          <p className="c2__quote-sub">
            Ви не просто підіймете лібідо - ви відкриєте доступ до своєї внутрішньої сили.
          </p>
        </div>
      </section>

      {/* ───── ЯК ПРОХОДИТЬ КУРС ───── */}
      <section className="c2__format">
        <div className="c2__container">
          <h2 className="c2__section-title">🔥 Як проходить курс</h2>
          <p className="c2__section-sub">Завдання які будуть:</p>
          <ul className="c2__format-list">
            {courseFormat.map((item, i) => (
              <li key={i}>
                <span>✨</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="c2__format-note">
            Без насилля.<br />
            Через задоволення і контакт з собою.
          </p>
        </div>
      </section>

      {/* ───── ПРОГРАМА 7 ДНІВ ───── */}
      <section className="c2__program">
        <div className="c2__container">
          <h2 className="c2__section-title">Шлях повернення до себе за 7 днів</h2>
          <p className="c2__section-sub">Практики легкі у виконанні, але глибокі за трансформацією</p>
          <div className="c2__timeline">
            {program.map((item) => (
              <div className="c2__tl-item" key={item.day}>
                <div className="c2__tl-marker">
                  <span>{item.day}</span>
                </div>
                <div className="c2__tl-body">
                  <div className="c2__tl-icon">{item.icon}</div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── РЕЗУЛЬТАТ ───── */}
      <section className="c2__transformation">
        <div className="c2__container">
          <h2 className="c2__section-title">💫 Результат</h2>
          <div className="c2__transform-block">
            <div className="c2__transform-from">
              <span className="c2__transform-label">Ти виходиш зі стану:</span>
              <p>"нічого не хочу"</p>
            </div>
            <div className="c2__transform-arrow">👉</div>
            <div className="c2__transform-to">
              <span className="c2__transform-label">в стан:</span>
              <p>"я жива, я відчуваю,<br />я хочу більше"</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── АВТОР ───── */}
      <section className="c2__author">
        <div className="c2__container">
          <div className="c2__author-inner">
            <div className="c2__author-img">
              <img src={HOST_IMAGE} alt="Мирослава Руденко" />
            </div>
            <div className="c2__author-bio">
              <h3>Мирослава Руденко</h3>
              <p>
                Практик тілесної терапії та жіночої енергії. Автор методики Delta&nbsp;Vortex -
                унікального поєднання тілесних практик та квантових медитацій.
                Допомагаю жінкам повертати тепло, потік та смак до життя,
                відкривати внутрішній ресурс і магніт для грошей та реалізації.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <section className="c2__faq">
        <div className="c2__container">
          <h2 className="c2__section-title">Питання та відповіді</h2>
          <div className="c2__faq-list">
            {faqs.map((faq, i) => (
              <div
                className={`c2__faq-item ${openFaq === i ? 'c2__faq-item--open' : ''}`}
                key={i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="c2__faq-q">
                  <span>{faq.q}</span>
                  <span className="c2__faq-arrow">{openFaq === i ? '−' : '+'}</span>
                </div>
                {openFaq === i && <p className="c2__faq-a">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── ОПЛАТА ───── */}
      {phase !== 'started' && (
        <section id="c2-payment" className="c2__payment">
          <div className="c2__container">
            <h2 className="c2__section-title">Приєднатися до курсу</h2>
            <p className="c2__section-sub">
              Оберіть зручний банк. Після оплати надішліть скрін у Telegram.
            </p>

            <div className="c2__price-block">
              <Tag size={17} />
              <span className="c2__price-label">Спеціальна ціна</span>
              <span className="c2__price-val">455 ₴</span>
            </div>

            <div className="c2__pay-cards">
              {[
                { key: 'mono',   Icon: Smartphone, label: 'Моно Банк' },
                { key: 'privat', Icon: CreditCard,  label: 'Приват Банк' },
              ].map(({ key, Icon, label }) => (
                <div className="c2__pay-card" key={key}>
                  <div className="c2__pay-head">
                    <Icon size={20} />
                    <span>{label}</span>
                  </div>
                  <div className="c2__pay-num">
                    <span>{formatCard(banks[key].card)}</span>
                    <button
                      className={`c2__copy ${copiedKey === key ? 'c2__copy--done' : ''}`}
                      onClick={() => handleCopy(key, banks[key].card)}
                      title="Скопіювати"
                    >
                      {copiedKey === key ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>
                  <div className="c2__pay-amount">455 ₴</div>
                </div>
              ))}
            </div>

            <button
              className="c2__btn c2__btn--telegram"
              onClick={() => window.open(TELEGRAM, '_blank', 'noopener,noreferrer')}
            >
              <Send size={17} />
              Надіслати скрін у Telegram
            </button>

            <div className="c2__secure">
              <Lock size={13} />
              <span>Безпечна оплата - Дані не зберігаються</span>
            </div>
          </div>
        </section>
      )}

      {/* ───── ФІНАЛЬНИЙ CTA ───── */}
      {phase !== 'started' && (
        <section className="c2__final-cta">
          <div className="c2__container">
            <Sparkles size={34} className="c2__cta-icon" />
            <h3>Готова активувати свою силу?</h3>
            <p>Приєднуйтесь до курсу та відчуйте трансформацію вже з першого дня</p>
            <a href="#c2-payment" className="c2__btn c2__btn--cta">
              Хочу з вами <ArrowRight size={17} />
            </a>
          </div>
        </section>
      )}

      {/* ───── TOAST ───── */}
      <div className={`c2__toast ${copiedKey ? 'c2__toast--show' : ''}`}>
        <Check size={15} />
        <span>Скопійовано</span>
      </div>
    </div>
  );
};

export default Courses2;
