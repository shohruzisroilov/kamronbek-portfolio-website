import { notFound } from "next/navigation";
import Image from "next/image";
import { PROJECTS } from "@/constants/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Kamronbek`,
    description: project.description,
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) return notFound();

  return (
    <div className="pt-18.25 pb-10 lg:pb-16">
      {/* Header */}
      <div className="mb-4 text-center md:mb-8">
        <h1
          data-aos="fade-up"
          className="text-text-primary mb-8 text-5xl font-semibold tracking-[-1.5px] sm:text-6xl xl:text-7xl xl:leading-[1.1]"
        >
          {project.title}
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-text-secondary mx-auto text-xl sm:text-2xl"
        >
          {project.description}
        </p>

        {/* Meta row */}
        <div className="mx-auto mt-10 grid max-w-205 grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          <div data-aos="fade-up" data-aos-delay="150">
            <p className="text-text-secondary mb-2 text-left text-sm uppercase">
              Role
            </p>
            <p className="text-text-primary text-left text-base">
              {project.myRole}
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <p className="text-text-secondary mb-2 text-left text-sm uppercase">
              Tools
            </p>
            <p className="text-text-primary text-left text-base">
              {project.tools}
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="250">
            <p className="text-text-secondary mb-2 text-left text-sm uppercase">
              Timeline
            </p>
            <p className="text-text-primary text-left text-base">
              {project.timeline}
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <p className="text-text-secondary mb-2 text-left text-sm uppercase">
              Year
            </p>
            <p className="text-text-primary text-left text-base">
              {project.year}
            </p>
          </div>
        </div>
      </div>

      {/* Hero image */}
      {project.images && project.images.length > 0 && (
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="bg-black-20 relative mb-14 flex aspect-16/7 w-full items-center justify-center overflow-hidden rounded-2xl"
        >
          <div className="absolute inset-0 flex items-center justify-center gap-2 py-4 sm:gap-3 sm:py-6 md:gap-4 md:py-10">
            {project.images.map((src, idx) => (
              <div key={idx} className="relative h-full shrink-0">
                <Image
                  src={src}
                  alt={`${project.title} screen ${idx + 1}`}
                  width={250}
                  height={504}
                  priority={idx === 0}
                  className="h-full w-auto"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content grid */}
      <div className="flex flex-col">
        {/* Problem */}
        {project.problem && (
          <div className="border-border max-w-3xl border-t py-10 md:py-14">
            <h2
              data-aos="fade-up"
              className="text-text-primary mb-4 text-3xl font-semibold sm:mb-8 sm:text-4xl sm:tracking-[-0.36px]"
            >
              Problem
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-text-secondary text-base sm:text-lg sm:leading-7"
            >
              {project.problem}
            </p>
          </div>
        )}

        {/* Solution */}
        {project.solution && (
          <div className="border-border border-t py-10 md:py-14">
            <h2
              data-aos="fade-up"
              className="text-text-primary mb-4 text-3xl font-semibold sm:mb-8 sm:text-4xl sm:tracking-[-0.36px]"
            >
              Solution
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-text-secondary mb-4 text-base sm:mb-6 sm:text-lg sm:leading-7"
            >
              {project.solution}
            </p>
            {project.solutionItems && project.solutionItems.length > 0 && (
              <ul className="flex flex-col gap-2">
                {project.solutionItems.map((item, i) => (
                  <li
                    key={item}
                    data-aos="fade-up"
                    data-aos-delay={i * 80}
                    className="text-text-secondary flex items-center gap-2 text-base sm:text-lg"
                  >
                    <span className="text-text-muted">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <p
              data-aos="fade-up"
              className="text-text-secondary mt-4 text-base sm:mt-6 sm:text-lg sm:leading-7"
            >
              {project.solutionDesc}
            </p>
          </div>
        )}

        {/* My Role */}
        {project.role && (
          <div className="border-border max-w-3xl border-t py-10 md:py-14">
            <h2
              data-aos="fade-up"
              className="text-text-primary mb-4 text-3xl font-semibold sm:mb-8 sm:text-4xl sm:tracking-[-0.36px]"
            >
              My Role
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-text-secondary mb-6 text-base whitespace-pre-line sm:text-lg sm:leading-7"
            >
              {project.role}
            </p>
            {project.responsibilities &&
              project.responsibilities.length > 0 && (
                <div>
                  <p
                    data-aos="fade-up"
                    data-aos-delay="150"
                    className="text-text-primary mb-3 text-sm font-medium tracking-wide uppercase"
                  >
                    Responsibilities included:
                  </p>
                  <ul className="flex flex-col gap-2">
                    {project.responsibilities.map((item, i) => (
                      <li
                        key={item}
                        data-aos="fade-up"
                        data-aos-delay={i * 80}
                        className="text-text-secondary flex items-center gap-2 text-base"
                      >
                        <span className="text-text-muted">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        )}

        {/* Process */}
        {project.process && project.process.length > 0 && (
          <div className="border-border border-t py-10 md:py-14">
            <h2
              data-aos="fade-up"
              className="text-text-primary mb-8 text-3xl font-semibold sm:text-4xl sm:tracking-[-0.36px]"
            >
              Process
            </h2>
            <div className="flex flex-col gap-8">
              {project.process.map((step, i) => (
                <div
                  key={step.title}
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
                  <p className="text-text-primary mb-4 text-lg font-semibold sm:text-xl sm:leading-7">
                    {i + 1}. {step.title}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {step.items.map((item) => (
                      <li
                        key={item}
                        className="text-text-secondary flex items-center gap-2 text-base sm:text-lg sm:leading-7"
                      >
                        <span className="text-text-muted">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Screens */}
        {project.keyScreens && project.keyScreens.length > 0 && (
          <div className="border-border border-t py-10 md:py-14">
            <h2
              data-aos="fade-up"
              className="text-text-primary mb-8 text-3xl font-semibold sm:text-4xl sm:tracking-[-0.36px]"
            >
              Key Screens
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.keyScreens.map((screen, i) => (
                <div
                  key={screen.id}
                  className="flex flex-col gap-3"
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
                  <div className="bg-black-20 relative aspect-4/5 overflow-hidden rounded-2xl">
                    <Image
                      src={screen.image}
                      alt={screen.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain object-bottom p-6 pt-10"
                    />
                  </div>
                  <p className="text-text-secondary text-center text-sm leading-5 font-normal sm:text-left">
                    {screen.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Outcome & Learnings */}
      {(project.outcomeResults || project.outcomeKeyLearning) && (
        <div className="border-border border-t py-10 md:py-14">
          <h2
            data-aos="fade-up"
            className="text-text-primary mb-8 text-3xl font-semibold sm:mb-10 sm:text-4xl sm:tracking-[-0.36px]"
          >
            Outcome & Learnings
          </h2>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            {project.outcomeResults && project.outcomeResults.length > 0 && (
              <div data-aos="fade-up" data-aos-delay="100">
                <p className="text-text-primary mb-4 text-base font-semibold sm:text-lg">
                  Results
                </p>
                <ul className="flex flex-col gap-2">
                  {project.outcomeResults.map((item, i) => (
                    <li
                      key={item}
                      data-aos="fade-up"
                      data-aos-delay={i * 80}
                      className="text-text-secondary flex items-start gap-2 text-base sm:text-lg sm:leading-7"
                    >
                      <span className="text-text-muted mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.outcomeKeyLearning && (
              <div
                data-aos="fade-up"
                data-aos-delay="200"
                className="max-w-120"
              >
                <p className="text-text-primary mb-4 text-base font-semibold sm:text-lg">
                  Key Learning
                </p>
                <p className="text-text-secondary text-base sm:text-lg sm:leading-7">
                  {project.outcomeKeyLearning}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
