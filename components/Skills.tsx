import { skillGroups } from "../data/profile";

export default function Skills() {
  return (
    <section id="skills" className="section section--paper" aria-labelledby="skills-title">
      <div className="section__inner">
        <h2 id="skills-title" className="section__title">
          Навыки
        </h2>
        <div className="skills__grid">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="skills__group-title">{group.title}</h3>
              <ul className="skills__list">
                {group.items.map((item) => (
                  <li key={item} className="skills__item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}