type SkillsIconProp = {
  src: string;
  alt: string;
  caption: string;
  className?: string;
};

/**
 * Displays an icon for a technology along with an overlay
 *
 * @param {string} src The image URL link for the icon image
 * @param {string} alt Alt text for the icon
 * @param {string} caption The text that appears on hover
 * @param {string} className Optional TailwindCSS classes
 *
 * @example
 * ```
 * <SkillsIcon src="http://insertImageURLHere.com/2" alt="React Icon" caption="React" />
 * ```
 */
function SkillsIcon({ src, alt, caption, className }: SkillsIconProp) {
  return (
    <div
      className={`group relative text-lg lg:text-2xl xl:text-3xl font-semibold size-20 sm:size-30 md:size-20 lg:size-35 xl:size-35 ${className}`}
    >
      <img src={src} alt={alt} className="absolute" />
      <div className="absolute flex opacity-0 group-hover:opacity-100 group-hover:bg-gray-500/60 justify-center items-center transition-all duration-200 rounded-4xl w-full h-full">
        <p className="text-white">{caption}</p>
      </div>
    </div>
  );
}

export default SkillsIcon;
