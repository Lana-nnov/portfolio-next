import { profile } from "../data/profile";

export default function Contacts() {
  return (
    <section id="contacts" className="section section--dark" aria-labelledby="contacts-title">
      <div className="section__inner">
        <h2 id="contacts-title" className="section__title">
          Контакты
        </h2>
        <p className="section__lead">
          Ищу работу в сфере веб-разработки. Открыта к полной и частичной
          занятости и проектным задачам, живу в {profile.city}, работаю
          удалённо или на месте.
        </p>

        <a className="contacts__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>

        <dl className="contacts__list">
          <div className="contacts__row">
            <dt>Telegram</dt>
            <dd>
              <a
                href={`https://t.me/${profile.telegram}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{profile.telegram}
              </a>
            </dd>
          </div>
          {/* <div className="contacts__row">
            <dt>Резюме</dt>
            <dd>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                Полная версия резюме
              </a>
            </dd>
          </div>
          <div className="contacts__row">
            <dt>Архив</dt>
            <dd>
              <a href={profile.archiveUrl} target="_blank" rel="noopener noreferrer">
                Предыдущее портфолио
              </a>
            </dd>
          </div> */}
        </dl>
      </div>
    </section>
  );
}