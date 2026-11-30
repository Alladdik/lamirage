import React from 'react';
import {
  PiTarget,
  PiHeart,
  PiLightning,
  PiSmiley,
} from 'react-icons/pi';
import './Massages.scss';

const BENEFITS = [
  {
    icon: PiTarget,
    title: "Зміцнення м'язів",
    text: "Підвищується тонус та еластичність інтимних м'язів, що є профілактикою багатьох жіночих захворювань.",
  },
  {
    icon: PiHeart,
    title: 'Покращення кровообігу',
    text: "Активізація кровообігу в органах малого тазу сприяє покращенню здоров'я та чутливості.",
  },
  {
    icon: PiLightning,
    title: 'Яскравіші відчуття',
    text: "Розвинені м'язи дарують нові, більш яскраві відчуття під час близькості як вам, так і вашому партнеру.",
  },
  {
    icon: PiSmiley,
    title: 'Впевненість у собі',
    text: "Володіння своїм тілом та вміння керувати інтимними м'язами дарує глибоку внутрішню опору.",
  },
];

const Massages = () => {
  return (
    <main className="lm-subpage lm-shell">
      <section className="lm-subhero">
        <span className="lm-kicker">ІНТИМНИЙ ФІТНЕС</span>
        <h1>Тренажерна методика</h1>
        <p>
          Сучасний та ефективний підхід до розвитку інтимних м'язів, заснований на поєднанні давніх знань та сучасних технологій. Використання спеціалізованих тренажерів, таких як вагінальні кульки або яйця з натурального каменю, дозволяє точно та безпечно пропрацьовувати м'язи тазового дна, досягаючи результатів значно швидше.
        </p>
      </section>

      <section className="lm-subsection">
        <h2>Переваги методики</h2>
        <div className="lm-benefits-grid">
          {BENEFITS.map((item) => {
            const IconComp = item.icon;
            return (
              <article key={item.title} className="lm-benefit-card">
                <span className="lm-benefit-icon">
                  <IconComp size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="lm-subsection">
        <h2>Як це виглядає</h2>
        <div className="lm-gallery-grid">
          <figure className="lm-gallery-frame">
            <img
              src="/tren1.jpg"
              alt="Тренажерна методика з нефритовим яйцем для інтимних м'язів"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="lm-gallery-frame">
            <img
              src="/tren2.jpg"
              alt="Тренажери для інтимного фітнесу та зміцнення тазового дна"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
    </main>
  );
};

export default Massages;
