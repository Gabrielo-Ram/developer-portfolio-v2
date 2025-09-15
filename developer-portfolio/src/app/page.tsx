import Image from "next/image";
import Section from "../../components/Section";
import ThreeCircle from "../../features/ThreeCircle";
import SingleCircle from "../../features/SingleCircle";
import Navbar from "../../components/Navbar";
import Card from "../../components/Card";
import SkillsIcon from "../../components/SkillsIcon";
import ProjectCard from "../../components/ProjectCard";
//Images
import Headshot from "../../public/Headshot.jpeg";
import EmailImage from "../../public/email.png";
import FrontendImage from "../../public/code.png";
import BackendImage from "../../public/pin.png";
import SEOImage from "../../public/code-review.png";
import PitchPilotImage from "../../public/PitchPilot.png";
import HCIPortfolioImage from "../../public/HCI Portfolio.png";
import DevPortfolioImage from "../../public/DevPortfoliov1.png";
import OvertimeCopyImage from "../../public/OvertimeCopy.png";

/**
 * This is central the 'Home' page
 */
export default function Home() {
  return (
    <div>
      <Navbar />
      <ThreeCircle className="absolute mx-auto" />

      <Section
        title="hero"
        className="h-screen flex flex-col items-center justify-center font-semibold"
      >
        <div className="grid grid-cols-5 grid-rows-3">
          <div className="col-span-5 md:col-span-3 row-span-2 flex items-end">
            <h1>
              A <span className="text-red">Full Stack Developer</span> creating
              products that solve <span className="text-blue">real-world</span>{" "}
              problems.
            </h1>
          </div>
          <div
            id="link-icons"
            className="inline-flex gap-8 items-center row-start-3 col-span-5 md:col-span-3 text-2xl"
          >
            <p>One Icon</p>
            <p>Two Icon</p>
            <p>Three Icon</p>
          </div>
          <div
            id="hero-image"
            className="col-start-4 col-span-2 row-span-3 p-5 h-150 overflow-clip rounded-3xl md:block hidden"
          >
            <Image
              src={Headshot}
              alt="An image of Gabriel Ramirez"
              loading="eager"
              className="rounded-3xl"
            />
          </div>
        </div>
      </Section>

      <Section
        title="Intro"
        className="bg-pink w-[125%] -translate-x-[10%] px-[10%] py-[10%] md:py-[5%] font-semibold"
      >
        <div className="w-[85%] mx-auto flex flex-col">
          <p className="text-center">
            Hey! I'm Gabe{" "}
            <span className="text-4xl md:text-5xl">
              — a developer who's all about making tech{" "}
              <span className="text-blue">feel human.</span>
            </span>
          </p>
          <p className="text-3xl md:text-4xl text-center mt-[9%] lg:mt-[5%]">
            From small websites to larger-scale apps, I want my builds to make
            your life easier.
          </p>
        </div>
      </Section>

      <Section title="services" className="h-screen font-semibold my-[4%]">
        <SingleCircle className="size-200 blur-md bg-orange/10" />
        <div className="h-full flex flex-col justify-center items-center py-[10%]">
          <h2 className="text-2xl md:text-4xl">What I can do</h2>
          <h1 className="text-4xl md:text-6xl text-blue !font-bold md:font-semibold">
            My Services
          </h1>

          <div
            id="cards-container"
            className="grid grid-rows-4 md:grid-cols-2 md:grid-rows-2 gap-6 w-7/8 xl:w-4/8 py-[5%] text-base"
          >
            <Card
              title="Frontend Development"
              blurb="Build websites attract and convert with Next.js and Tailwind CSS"
            >
              <Image src={FrontendImage} alt="Frontend Card" />
            </Card>
            <Card
              title="Backend Development"
              blurb="Develop server-side applicatinos with Node.js and Express"
            >
              <Image src={BackendImage} alt="Backend Card" />
            </Card>
            <Card
              title="SEO"
              blurb="Optimize websites to help rank higher on search engine results"
            >
              <Image src={SEOImage} alt="SEO Card" />
            </Card>
            <Card
              title="Email Marketing"
              blurb="Deploy email marketing campaigns for personal & product brands"
            >
              <Image src={EmailImage} alt="Email Card" />
            </Card>
          </div>
        </div>
      </Section>

      <Section
        title="skills"
        className="h-full md:h-screen font-semibold my-[40%] md:my-[10%] lg:text-6xl text-4xl text-center"
      >
        <h2 className="text-2xl md:text-4xl">How I work</h2>
        <h1 className="text-4xl md:text-6xl text-blue !font-bold md:font-semibold">
          My Skills
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-[5%] border-black rounded-4xl py-5 px-10">
          <h3 className="flex justify-center items-center w-full h-full border-b-1 md:border-b-0 md:border-r-1 text-5xl relative">
            Development Skills
            <div className="absolute w-full h-full flex items-center justify-center">
              <div className="size-100 sm:size-105 translate-y-35 md:translate-y-0 md:size-80 lg:size-90 xl:size-110 rounded-full bg-blue/10 blur-md"></div>
            </div>
          </h3>
          <div
            id="development-icons"
            className="inline-grid grid-cols-3 gap-10"
          >
            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
              alt="React Icon"
              caption="React"
            />
            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
              alt="TypeScript Icon"
              caption="Typescript"
            />

            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg"
              alt="NextJS Icon"
              caption="NextJs"
            />

            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg"
              alt="Node Icon"
              caption="Node"
            />

            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg"
              alt="Express Icon"
              caption="Express"
            />

            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
              alt="TailwindCSS Icon"
              caption="TailwindCSS"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-[5%] border-black rounded-4xl py-5 px-10">
          <h3 className="flex justify-center items-center w-full h-full border-b-1 md:border-b-0 md:border-r-1 text-5xl relative">
            Design Skills
            <div className="absolute w-full h-full flex items-center justify-center">
              <div className="size-100 sm:size-105 translate-y-35 md:translate-y-0  md:size-80 lg:size-90 xl:size-110 rounded-full bg-red/10 blur-md"></div>
            </div>
          </h3>
          <div
            id="development-icons"
            className="inline-grid grid-cols-3 gap-10"
          >
            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg"
              alt="Canva Icon"
              caption="Canva"
            />
            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg"
              alt="Figma Icon"
              caption="Figma"
            />
            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/slack/slack-original.svg"
              alt="Slack Icon"
              caption="Slack"
            />
            <SkillsIcon
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webflow/webflow-original.svg"
              alt="Webflow Icon"
              caption="Webflow"
            />
          </div>
        </div>
      </Section>

      <Section
        title="Projects"
        className="font-semibold my-[60%] md:my-[30%] lg:text-6xl text-4xl text-center"
      >
        <h2 className="text-2xl md:text-3xl">What I've done</h2>
        <h1 className="text-4xl md:text-6xl text-blue !font-bold md:font-semibold mb-[5%]">
          Featured Projects
        </h1>

        <div id="project-list">
          <ProjectCard
            title="PitchPilot"
            summary="Helping startup founders create compelling pitch decks with an AI web application"
            skills={["React", "Express", "NodeJS", "MCP"]}
            coverSrc={PitchPilotImage}
            url="/pitchPilot"
          />

          <ProjectCard
            title="OvertimeCopy"
            summary="Designed and implemented a landing page for a copywriting business"
            skills={["HTML", "CSS", "SEO", "Copywriting"]}
            coverSrc={OvertimeCopyImage}
            url="/overtimeCopy"
          />

          <ProjectCard
            title="HCI Coursework Portfolio Site"
            summary="Created an online portfolio to display my work in a Human-Computer Interaction course"
            skills={["HTML", "CSS", "GitHub"]}
            coverSrc={HCIPortfolioImage}
            url="/hciportfolio"
          />

          <ProjectCard
            title="Developer Portfolio v1"
            summary="The first frontend project I ever completed — a developer portfolio to present my skills and projects"
            skills={["HTML", "CSS", "GitHub"]}
            coverSrc={DevPortfolioImage}
            url="firstportfolio"
          />
        </div>
      </Section>
    </div>
  );
}
