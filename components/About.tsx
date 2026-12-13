export default function About() {
  return (
    <section id="about" className="section section--white" aria-labelledby="about-title">
      <div className="section__inner about">
        <h2 id="about-title" className="section__title">
          Обо мне
        </h2>
        <div className="about__text">
          <p>
            Frontend-разработчик с опытом масштабной вёрстки: 100+ адаптивных лендингов по макетам Figma и миграция 300+ лендингов в единый формат. 
          </p>
          <p>
            Выстраиваю процессы через универсальный шаблон, участвовала в разработке UI-компонентов и внутреннего CSS-фреймворка, интегрирую страницы с продающими системами и API, слежу за качеством кода: линтеры, CI/CD, код-ревью. 
          </p>
          <p>
            Стек: Pug, SCSS, Gulp(Vite), Node.js; использую Claude Code и Codex для ускорения разработки.
          </p>  
        </div>
      </div>
    </section>
  );
}