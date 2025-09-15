import { StaticImageData } from "next/image";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  title: string;
  blurb: string;
  className?: string;
}

/**
 * An individual card component used in the 'My Services' section
 *
 * @param {ReactNode} children Any extra React components to be placed inside the card. I add <Image/> here
 * @param {string} title The title of the service
 * @param {string} blurb A short blurb describing the service and the tech used
 * @param {string} className An optional prop to add Tailwind classes
 */
function Card({ children, title, blurb, className }: CardProps) {
  return (
    <div
      className={`border-2 border-red rounded-3xl flex md:flex-col justify-center items-center py-2 px-6 md:px-2 hover:border-white transition-all duration-200 z-2 ${className}`}
    >
      <div id="image-wrapper" className="w-1/4 md:max-w-1/4">
        {children}
      </div>
      <div className="flex flex-col md:text-center justify-center md:items-center pl-5 md:pl-0">
        <h3 className="text-2xl text-blue font-bold">{title}</h3>
        <p className="w-3/4">{blurb}</p>
      </div>
    </div>
  );
}

export default Card;
