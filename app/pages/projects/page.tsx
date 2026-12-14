import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/app/data/projects"

function ProjectCard({ title, description, link, image, tags }: Project) {
  return (
    <div className="bg-[#2c2c2ce3] rounded-md w-full md:w-[320px] lg:w-[450px] xl:w-[580px] h-auto">
      <div data-aos="fade-up" data-aos-delay="200">
          <Image className="w-full h-full rounded-xl" src={image} alt={`${title} preview`} />

        <div className="p-4">
          {/* CHANGE START: title row with the new "Live link" button */}
<div className="flex items-center justify-between gap-3 mb-2">
  <h3 className="text-left text-base md:text-[18px] font-bold">{title}</h3>
  <Link
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="shrink-0 bg-[#397eff] hover:bg-[#2563eb] text-white text-xs font-semibold px-3 py-2 rounded-full transition-colors"
  >
    Live link
  </Link>
</div>
{/* CHANGE END */}
          <p className="text-left text-xs">{description}</p>

          <div className="flex flex-wrap gap-4 mt-6 mb-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#181818f2] border border-[#0e0e0e] px-3 py-2 rounded-full text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section data-aos="fade-up" data-aos-delay="200" className="text-center mt-28 md:mt-42" id="projects">
      <h2 className="text-2xl md:text-3xl text-[#397eff] mb-6 font-bold">Projects</h2>
      <p className="mb-4 text-xs md:text-base p-4">
        Below are various projects I&apos;ve built, made up of personal and clients projects:
      </p>

      <div className="flex justify-center items-center flex-wrap w-full gap-12 xl:gap-[72px] p-[18px] m-auto">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}