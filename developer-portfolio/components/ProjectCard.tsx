import { StaticImageData } from "next/image";
import Link from "next/link";
import Image from "next/image";

type ProjectCardProps = {
  title: string;
  summary: string;
  skills: string[];
  coverSrc: StaticImageData;
  url: string;
};

/**
 * Displays information about a completed project and navigates to a blog post about that project
 *
 * @param {string} title The name of the proejct
 * @param {string} summary A short 1 sentence summary of the project
 * @param {string[]} skills An array of the technologies used
 * @param {string} coverSrc The image URL for the cover image
 * @param {string} url The URL to navigate to when this component is clicked
 *
 * @example
 * ```
 * <ProjectCard
 *   title="PitchPilot"
 *   summary="Helping startup founders create compelling pitch decks with AI"
 *   skills={["React", "Express", "MCP"]}
 *   coverSrc="http://insertimageURLhere.com/2"
 *   url="/pitchPilot"
 * ```
 */
function ProjectCard({
  title,
  summary,
  skills,
  coverSrc,
  url,
}: ProjectCardProps) {
  return (
    <Link href={url} className="">
      <div className="grid lg:grid-cols-2 grid-cols-1 hover:bg-gray-200/42 px-3 rounded-3xl hover:cursor-pointer transition-all duration-300 font-semibold text-left gap-10 my-[10%] md:my-0 py-3">
        <div className="px-3 py-3 bg-gray-400 rounded-3xl mx-2">
          <Image src={coverSrc} alt={title} className="rounded-3xl" />
        </div>
        <div className="flex flex-col justify-around py-3 px-5">
          <div className="[&>*]:my-2">
            <h3 className="text-2xl">{title}</h3>
            <p className="text-3xl">{summary}</p>
          </div>

          <div className="flex items-center gap-5 mt-[3%]">
            {skills.map((skill, index) => (
              <p key={index} className="text-lg text-gray-600">
                {skill}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
