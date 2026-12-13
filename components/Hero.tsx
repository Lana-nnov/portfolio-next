import Image from "next/image";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="hero" className="section section--white hero">
      <div className="section__inner">
        <div className="hero__layout">
          <div className="hero__content">
            <p className="hero__byline">
              {profile.name}, {profile.role}
            </p>
            <h1 className="hero__title">
              Верстаю адаптивные сайты и лендинги по макетам Figma
            </h1>
            <p className="hero__lead">
              Аккуратный валидный код, PixelPerfect, БЭМ. Работаю с WordPress,
              Битрикс, Tilda и GetCourse, а сейчас расту в сторону
              frontend-разработки: JavaScript, React, Next.js.
            </p>

            <div className="hero__actions">
              <a className="button button--primary" href="#projects">
                Смотреть работы
              </a>
              <a className="button button--ghost" href="#contacts">
                Связаться
              </a>
            </div>
          </div>

          {/* Правая колонка: окно браузера с моей работой и телефон с мобильной
              версией. Чтобы поставить фото, замените всё внутри этого блока
              на одну картинку (см. комментарий в CSS). */}
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__browser">
              <div className="hero__browser-bar">seo-zharkov.ru</div>
              <div className="hero__browser-screen">
                <Image
                  className="hero__browser-shot"
                  src="/projects/seo-zharkov.ru_.webp"
                  alt=""
                  fill
                  loading="eager"
                  sizes="(min-width: 1000px) 560px, 100vw"
                />
              </div>
            </div>
            <div className="hero__phone">
              <Image
                className="hero__phone-shot"
                src="/projects/advance.ru_online_oge_math-mobile.webp"
                alt=""
                fill
                loading="eager"
                sizes="160px"
              />
            </div>
          </div>
        </div>

        <dl className="hero__facts">
          <div className="hero__fact">
            <dt>Опыт</dt>
            <dd>Более 5 лет в веб-разработке</dd>
          </div>
          <div className="hero__fact">
            <dt>Платформы</dt>
            <dd>WordPress, Битрикс, Tilda, MODX</dd>
          </div>
          <div className="hero__fact">
            <dt>Где и как</dt>
            <dd>{profile.city}, удалённо или на месте</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}