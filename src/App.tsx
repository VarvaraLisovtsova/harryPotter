import { FormEvent, useState } from 'react';
import heroImage from './assets/harry-hero.jpg';
import harryPortrait from './assets/harry-portrait.jpg';
import filmChamber from './assets/gallery/film-chamber.jpg';
import filmDuel from './assets/gallery/film-duel.jpg';
import filmHedwig from './assets/gallery/film-hedwig.jpg';
import filmHogwartsExpress from './assets/gallery/film-hogwarts-express.jpg';
import filmOllivanders from './assets/gallery/film-ollivanders.jpg';
import filmPhilosophersStone from './assets/gallery/film-philosophers-stone.jpg';
import myWandIcon from './assets/favicon.png';

const navigation = [
  ['О персонаже', '#about'],
  ['Галерея', '#gallery'],
  ['Факультеты', '#houses'],
  ['Цитаты', '#quotes'],
  ['Контакты', '#contact'],
];

const houses = [
  {
    name: 'Гриффиндор',
    letter: 'G',
    motto: 'Смелость в каждом сердце',
    traits: 'Храбрость · Честь · Решимость',
    className: 'gryffindor',
  },
  {
    name: 'Слизерин',
    letter: 'S',
    motto: 'Величие начинается с цели',
    traits: 'Амбиции · Хитрость · Лидерство',
    className: 'slytherin',
  },
  {
    name: 'Когтевран',
    letter: 'R',
    motto: 'Знание — высшая магия',
    traits: 'Мудрость · Ум · Творчество',
    className: 'ravenclaw',
  },
  {
    name: 'Пуффендуй',
    letter: 'H',
    motto: 'Верность сильнее заклятий',
    traits: 'Трудолюбие · Доброта · Верность',
    className: 'hufflepuff',
  },
];

const gallery = [
  { src: filmPhilosophersStone, title: 'Философский камень', position: 'center' },
  { src: filmOllivanders, title: 'В лавке Олливандера', position: 'center' },
  { src: filmHogwartsExpress, title: 'Хогвартс-экспресс', position: 'center' },
  { src: filmChamber, title: 'Тайная комната', position: 'center' },
  { src: filmDuel, title: 'Дуэльный клуб', position: 'center' },
  { src: filmHedwig, title: 'Гарри и Букля', position: 'center' },
];

function WandIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path className="wand" d="M7.2 27.4 22.6 12l-2.7-2.7L4.5 24.7a1.9 1.9 0 0 0 2.7 2.7Z" />
      <path className="spark" d="m25 3 1.1 3.2L29 7.5l-2.9 1.3L25 12l-1.2-3.2L21 7.5l2.8-1.3L25 3ZM16.5 3l.6 1.7 1.6.7-1.6.7-.6 1.8-.6-1.8-1.6-.7 1.6-.7.6-1.7Zm11.7 10.6.5 1.3 1.2.5-1.2.6-.5 1.3-.5-1.3-1.2-.6 1.2-.5.5-1.3Z" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`menu-icon ${open ? 'open' : ''}`} aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Record<string, string> = {};
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (name.length < 2) nextErrors.name = 'Укажите ваше имя';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Проверьте адрес почты';
    if (message.length < 10) nextErrors.message = 'Напишите хотя бы 10 символов';

    if (Object.keys(nextErrors).length) {
      event.preventDefault();
      setErrors(nextErrors);
    }
  };

  return (
    <div className="site-shell">
      <header className="header">
        <a href="#top" className="brand" aria-label="Гарри Поттер — на главную">
<span className="brand-mark">
  <WandIcon />
</span>
          <span>Гарри Поттер</span>
        </a>

        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Основная навигация">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </header>

      <main>
        <section
          id="top"
          className="hero"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-label="Гарри Поттер на фоне ночного Хогвартса"
        >
          <div className="stars" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow">История, изменившая волшебный мир</p>
            <h1>
              Гарри
              <br />
              <em>Поттер</em>
            </h1>
            <p className="hero-subtitle">Мальчик, который выжил</p>
            <div className="hero-quote">
              <span>“</span>
              <p>Не жалей умерших. Жалей живых, и в особенности тех, кто живёт без любви.</p>
            </div>
            <a className="gold-button" href="#about">
              Узнать больше
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="scroll-cue" aria-hidden="true">
            <span />
            Листайте вниз
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="section-heading">
            <p className="eyebrow">О персонаже</p>
            <h2>Мальчик со шрамом</h2>
            <span className="ornament">✦</span>
          </div>

          <div className="about-grid">
            <div className="portrait-frame">
              <img src={harryPortrait} alt="Гарри Поттер с волшебной палочкой" />
              <div className="frame-corner top-left" />
              <div className="frame-corner bottom-right" />
            </div>
            <div className="about-copy">
              <p className="lead">
                Гарри Джеймс Поттер родился 31 июля 1980 года в семье волшебников Джеймса и Лили
                Поттер.
              </p>
              <p>
                Едва ему исполнился год, Тёмный Лорд Волан-де-Морт попытался убить мальчика. Любовь
                матери защитила Гарри: заклятие обратилось против самого волшебника, оставив на лбу
                ребёнка лишь шрам в форме молнии.
              </p>
              <p>
                В одиннадцать лет Гарри узнал о мире магии и поступил в Хогвартс. Там он обрёл
                настоящих друзей, стал ловцом сборной Гриффиндора и встретил судьбу, которая привела
                его к финальной битве за свободу волшебного мира.
              </p>

              <div className="facts">
                <article>
                  <span>01</span>
                  <h3>Избранный</h3>
                  <p>Единственный, кто пережил смертельное заклятие</p>
                </article>
                <article>
                  <span>02</span>
                  <h3>Гриффиндорец</h3>
                  <p>Храбрый сердцем и верный своим друзьям</p>
                </article>
                <article>
                  <span>03</span>
                  <h3>Ловец</h3>
                  <p>Самый молодой игрок за целое столетие</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="section gallery-section">
          <div className="section-heading light">
            <p className="eyebrow">Мир магии</p>
            <h2>Галерея воспоминаний</h2>
            <span className="ornament">✦</span>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <figure className={`gallery-item item-${index + 1}`} key={item.title}>
                <img src={item.src} alt={item.title} style={{ objectPosition: item.position }} />
                <figcaption>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="houses" className="section houses-section">
          <div className="section-heading">
            <p className="eyebrow">Выбери свой путь</p>
            <h2>Факультеты Хогвартса</h2>
            <p className="heading-note">«Их основали четверо волшебников, великих и мудрых»</p>
          </div>
          <div className="houses-grid">
            {houses.map((house) => (
              <article className={`house-card ${house.className}`} key={house.name}>
                <div className="crest">
                  <span>{house.letter}</span>
                </div>
                <p className="house-label">Факультет</p>
                <h3>{house.name}</h3>
                <div className="mini-ornament">— ◆ —</div>
                <p className="motto">«{house.motto}»</p>
                <p className="traits">{house.traits}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="quotes" className="section quotes-section">
          <div className="section-heading light">
            <p className="eyebrow">Слова, которые остаются</p>
            <h2>Мудрость волшебного мира</h2>
          </div>
          <div className="quotes-grid">
            <blockquote className="quote-card featured">
              <span className="quote-mark">“</span>
              <p>Счастье можно найти даже в самые тёмные времена, если не забывать обращаться к свету.</p>
              <footer>Альбус Дамблдор</footer>
            </blockquote>
            <div className="quote-stack">
              <blockquote className="quote-card">
                <p>Важно не то, кем ты родился, а то, кем ты стал.</p>
                <footer>Альбус Дамблдор</footer>
              </blockquote>
              <blockquote className="quote-card">
                <p>Нас определяют не заложенные в нас качества, а только наш выбор.</p>
                <footer>Альбус Дамблдор</footer>
              </blockquote>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-copy">
            <p className="eyebrow">Совиная почта</p>
            <h2>Напишите в Хогвартс</h2>
            <p>
              Есть вопрос или просто хочется поделиться любимым моментом? Отправьте письмо — сова
              найдёт дорогу.
            </p>
            <div className="address-line">
              <span>HP</span>
              <p>
                <strong>Хогвартс, Шотландия</strong>
                <br />
                Доставка совами круглосуточно
              </p>
            </div>
          </div>

          <form
            className="contact-form"
            action="https://formspree.io/f/your-form-id"
            method="POST"
            onSubmit={validateForm}
            noValidate
          >
            <div className="field-row">
              <label>
                <span>Ваше имя</span>
                <input name="name" type="text" placeholder="Гарри Поттер" aria-invalid={!!errors.name} />
                {errors.name && <small>{errors.name}</small>}
              </label>
              <label>
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  placeholder="owl@hogwarts.com"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <small>{errors.email}</small>}
              </label>
            </div>
            <label>
              <span>Сообщение</span>
              <textarea
                name="message"
                rows={5}
                placeholder="Напишите ваше послание..."
                aria-invalid={!!errors.message}
              />
              {errors.message && <small>{errors.message}</small>}
            </label>
            <button className="gold-button submit-button" type="submit">
              Отправить сову
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </section>
      </main>

       <footer className="footer">
          <p className="copyright">© 2026 · Посвящается миру, который всегда с нами</p>
          <p className="image-credits">
          </p>
        </footer>
      </div>
    );
}
