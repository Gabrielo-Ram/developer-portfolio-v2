/**
 * The Navbar component that links to other pages
 *
 * @example
 * <Navbar />
 */
function Navbar() {
  return (
    <div className="fixed top-5 border-2 border-gray bg-white/90 flex justify-between w-[80%] px-[4%] md:px-[2%] py-[2%] md:py-[0.6%] rounded-3xl text-xl z-5">
      <h3>Gabriel Ramirez</h3>

      <ul className="flex justify-center gap-2 text-black/60">
        <li>Link 1</li>
        <li>Link 2</li>
        <li>Link 3</li>
      </ul>
    </div>
  );
}

export default Navbar;
