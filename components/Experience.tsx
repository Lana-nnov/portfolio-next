import { education, jobs } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section section--white" aria-labelledby="experience-title">
      <div className="section__inner">
        <h2 id="experience-title" className="section__title">
          Опыт
        </h2>

        <ol className="timeline">
          {jobs.map((job) => (
            <li key={job.company + job.period} className="timeline__item">
              <p className="timeline__period">{job.period}</p>
              <div>
                <h3 className="timeline__company">{job.company}</h3>
                <p className="timeline__role">{job.role}</p>
                <ul className="timeline__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="section__title experience__subtitle">Образование</h2>

        <ol className="timeline">
          {education.map((item) => (
            <li key={item.year + item.title} className="timeline__item">
              <p className="timeline__period">{item.year}</p>
              <div>
                <h3 className="timeline__company">{item.place}</h3>
                <p className="timeline__role">{item.title}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}