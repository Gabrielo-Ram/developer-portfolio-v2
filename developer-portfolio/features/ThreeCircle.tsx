interface ThreeCircleProps {
  className?: string;
}

/**
 * This is the component that draws in the three blurred circles behind the Navbar
 *
 * @example
 * <ThreeCircle />
 */
function ThreeCircle({ className }: ThreeCircleProps) {
  return (
    <div
      className={`w-[80%] h-30 inline-flex justify-center items-center ${className}`}
    >
      <div
        id="red-circle"
        className="bg-red/10 rounded-full w-90 h-73 -translate-x-79 translate-y-18 absolute blur-sm"
      ></div>
      <div
        id="blue-circle"
        className="bg-blue/10 rounded-full w-90 h-73 absolute blur-sm"
      ></div>
      <div
        id="orange-circle"
        className="bg-orange/10 rounded-full w-90 h-73 translate-x-79 translate-y-18 absolute blur-sm"
      ></div>
    </div>
  );
}

export default ThreeCircle;
