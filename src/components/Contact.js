import React, { useState } from 'react';
import {
  PiInstagramLogo,
  PiTelegramLogo,
  PiPhone,
  PiCopy,
  PiCheck,
  PiArrowUpRight,
} from 'react-icons/pi';
import './Contact.scss';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText('+380661317566');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <main className="lm-contact-page lm-shell">
      <div className="lm-contact-wrap">
        <span className="lm-kicker">ПРЯМИЙ ЗВ'ЯЗОК</span>
        <h1>Зв'яжіться зі мною</h1>
        <p className="lm-contact-lead">
          Оберіть зручний для вас спосіб зв'язку для запису на консультацію, сесію або уточнення деталей курсу.
        </p>

        <div className="lm-contact-grid">
          <a
            href="https://www.instagram.com/lamirage_studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="lm-contact-card"
          >
            <span className="lm-contact-icon">
              <PiInstagramLogo size={22} />
            </span>
            <div className="lm-contact-meta">
              <strong>Instagram</strong>
              <span>Робочий профіль студії</span>
            </div>
            <PiArrowUpRight size={18} className="lm-contact-arrow" />
          </a>

          <a
            href="https://www.instagram.com/myroslavarudenko/"
            target="_blank"
            rel="noopener noreferrer"
            className="lm-contact-card"
          >
            <span className="lm-contact-icon">
              <PiInstagramLogo size={22} />
            </span>
            <div className="lm-contact-meta">
              <strong>Instagram</strong>
              <span>Особистий блог Мирослави</span>
            </div>
            <PiArrowUpRight size={18} className="lm-contact-arrow" />
          </a>

          <a
            href="https://t.me/myroslavarudenko"
            target="_blank"
            rel="noopener noreferrer"
            className="lm-contact-card"
          >
            <span className="lm-contact-icon">
              <PiTelegramLogo size={22} />
            </span>
            <div className="lm-contact-meta">
              <strong>Telegram</strong>
              <span>Написати повідомлення напряму</span>
            </div>
            <PiArrowUpRight size={18} className="lm-contact-arrow" />
          </a>

          <button
            type="button"
            className="lm-contact-card lm-contact-card--btn"
            onClick={copyPhone}
          >
            <span className="lm-contact-icon">
              <PiPhone size={22} />
            </span>
            <div className="lm-contact-meta">
              <strong>+380 66 131 75 66</strong>
              <span>{copied ? 'Номер скопійовано!' : 'Натисніть, щоб скопіювати'}</span>
            </div>
            {copied ? (
              <PiCheck size={18} className="lm-contact-copied" />
            ) : (
              <PiCopy size={18} className="lm-contact-arrow" />
            )}
          </button>
        </div>
      </div>
    </main>
  );
};

export default Contact;
