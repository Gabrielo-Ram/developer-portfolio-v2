interface SingleCircleProps {
  className?: string;
}

/**
 * A background circle
 *
 * @param {string} className Optional extra Tailwind CSS classes
 */
function SingleCircle({ className }: SingleCircleProps) {
  return (
    <div className="absolute w-full h-screen flex justify-center items-center">
      <div className={`rounded-full ${className}`}></div>
    </div>
  );
}

export default SingleCircle;
