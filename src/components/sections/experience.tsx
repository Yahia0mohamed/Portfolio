import { experience } from "../../data/portfolio";

const WorkExperience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen bg-bg text-txt px-4 sm:px-6 py-5 md:py-22 flex flex-col items-center"
    >
      <div className="max-w-5xl w-full text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-p">
          Work Experience
        </h2>
      </div>

      {/* Timeline */}
      <div
        className="
      relative max-w-4xl w-full
      before:content-['']
      before:absolute
      before:left-4 md:before:left-1/2
      before:-translate-x-1/2
      before:bg-p
      before:w-1
      before:h-full
    "
      >
            <div className="relative max-w-4xl w-full">
              {/* Vertical line */}
              <div className="absolute left-4 md:left-1/2 top-0 h-full w-1 bg-p -translate-x-1/2" />
              {experience.map((exp, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div key={idx} className="relative mb-10 flex">
                    {/* Card */}
                    <div
                      className={`
                        w-full md:w-1/2
                        pl-12 md:px-6
                        ${isLeft ? "md:ml-auto md:text-right" : "md:mr-auto"}
                      `}
                    >
                      <div className="bg-secondary/20 p-6 rounded-lg">
                        <span className="text-sm text-s font-bold">
                          {exp.period}
                        </span>
                        <h3 className="mt-2 font-bold text-2xl">{exp.role}</h3>
                        <h4 className="text-md font-semibold text-a">
                          {exp.company}
                        </h4>
                        <p className="mt-2 text-sm">{exp.description}</p>
                      </div>
                    </div>

                    {/* Dot */}
                    <span className="absolute left-4 md:left-1/2 top-6 w-4 h-4 bg-p rounded-full -translate-x-1/2" />
                  </div>
                );
              })}
            </div>
      </div>
    </section>
  );
};

export default WorkExperience;
