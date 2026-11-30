import React, { useState } from 'react';
import {
  PiCaretDown,
  PiHeart,
  PiSunDim,
  PiDrop,
  PiShieldCheck,
} from 'react-icons/pi';
import './YoniMassage.scss';

const ACCORDION_DATA = [
  {
    id: 'what',
    icon: PiHeart,
    title: 'Що таке Йоні Масаж?',
    paragraphs: [
      "Йоні (Yoni) це санскритське слово, що з любов'ю та повагою означає жіноче начало. Його перекладають як «священний простір» або «джерело життя». Це центр жіночої енергії, інтуїції та творчості.",
      "Йоні масаж це глибока, чуттєва та терапевтична практика, що поєднує ніжний дотик, дихання та свідому увагу. Його мета не лише фізичне задоволення, а й зцілення емоційних блоків, звільнення від стресу та пробудження вашої природної сексуальної енергії.",
    ],
  },
  {
    id: 'benefits',
    icon: PiSunDim,
    title: 'Які переваги я отримаю?',
    paragraphs: [
      'Пробудження чуттєвості: повернення яскравих відчуттів та глибоке розуміння власного тіла.',
      'Емоційне зцілення: звільнення від застарілої напруги, страхів та емоційних блоків, що зберігаються в тілі.',
      "Зміцнення здоров'я: покращення кровообігу в органах малого тазу, що позитивно впливає на жіноче здоров'я.",
      'Прийняття себе та гармонія у стосунках: глибше розуміння власної природи позитивно впливає на близькість із партнером.',
    ],
  },
  {
    id: 'expect',
    icon: PiDrop,
    title: 'Чого очікувати під час сеансу?',
    paragraphs: [
      'Сеанс проходить в атмосфері повної довіри, безпеки та конфіденційності. Усе починається з розмови, де ми обговорюємо ваші очікування та встановлюємо комфортні межі.',
      'Процес включає розслаблюючий масаж усього тіла, щоб зняти напругу, і лише потім, з вашої повної згоди, майстер переходить до ніжної та шанобливої роботи із зоною йоні. Основна увага приділяється вашому диханню та відчуттям.',
    ],
  },
  {
    id: 'precautions',
    icon: PiShieldCheck,
    title: 'Безпека та протипоказання',
    paragraphs: [
      'Ваша безпека головний пріоритет. У роботі дотримано всіх необхідних стандартів стерильності та гігієни.',
      'Протипоказання: менструація, вагітність, гострі запальні процеси органів малого тазу, інфекційні захворювання. За наявності сумнівів рекомендується попередня консультація.',
    ],
  },
];

const YoniMassage = () => {
  const [openAccordion, setOpenAccordion] = useState('what');

  return (
    <main className="lm-yoni-page lm-shell">
      <section className="lm-yoni-hero">
        <div className="lm-yoni-hero-copy">
          <span className="lm-kicker">ТАНТРИЧНА ТЕРАПІЯ ТА ВІДНОВЛЕННЯ</span>
          <h1>Мистецтво Йоні Масажу</h1>
          <p>
            Шлях до пробудження жіночої енергії, чуттєвості та глибокого зцілення у просторі довіри та дбайливої уваги.
          </p>
        </div>

        <div className="lm-yoni-hero-media">
          <img
            src="/background.jpg"
            alt="Атмосфера студії LaMirage для тілесних практик"
            width={1440}
            height={900}
            decoding="async"
          />
        </div>
      </section>

      <section className="lm-yoni-accordion">
        {ACCORDION_DATA.map((item) => {
          const IconComp = item.icon;
          const isOpen = openAccordion === item.id;
          return (
            <article key={item.id} className="lm-yoni-item">
              <button
                type="button"
                className="lm-yoni-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenAccordion(isOpen ? null : item.id)}
              >
                <span className="lm-yoni-icon">
                  <IconComp size={20} />
                </span>
                <span className="lm-yoni-title">{item.title}</span>
                <PiCaretDown
                  size={18}
                  className={`lm-yoni-caret ${isOpen ? 'open' : ''}`}
                />
              </button>

              {isOpen && (
                <div className="lm-yoni-content">
                  {item.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
};

export default YoniMassage;
