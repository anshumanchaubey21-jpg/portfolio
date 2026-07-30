function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/70 backdrop-blur-md border-b border-slate-700 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-3xl font-bold text-blue-500">
          Anshuman.
        </h1>

        <ul className="hidden md:flex gap-10 text-gray-300 font-medium">

         <a href="#home" className="hover:text-blue-500 cursor-pointer">
  Home
</a>

<a href="#about" className="hover:text-blue-500 cursor-pointer">
  About
</a>

<a href="#skills" className="hover:text-blue-500 cursor-pointer">
  Skills
</a>

<a href="#projects" className="hover:text-blue-500 cursor-pointer">
  Projects
</a>

<a href="#education" className="hover:text-blue-500 cursor-pointer">
  Education
</a>

<a href="#contact" className="hover:text-blue-500 cursor-pointer">
  Contact
</a>

        </ul>

        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold">
          Resume
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
