function Footer() {
  return (
    <footer className="text-gray-500 py-6 text-center mt-16">
        <a
        href="https://github.com/ebukaHenry"
     target="_blank"
     rel="noopener noreferrer"
        className="text-gray-600 hover:text-gray-900 text-2xl m-2 transition duration-300"
     >
        <i className="fa-brands fa-github"></i>
      </a>

      <a
        href="https://linkedin.com/in/ebuka-henry-964655206"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-600 hover:text-gray-900 text-2xl m-2 transition duration-300"
      >
        <i className="fa-brands fa-linkedin"></i>
      </a>

      <a
        href="mailto:okaforebuka47@gmail.com"
        className="text-gray-600 hover:text-gray-900 text-2xl m-2 transition duration-300"
      >
        <i className="fa-solid fa-envelope"></i>
      </a>

      <a
        href="https://twitter.com/henrrySuccess"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-600 hover:text-gray-900 text-2xl m-2 transition duration-300"
      >
        <i className="fa-brands fa-x-twitter"></i>
      </a>


      <p className="text-xs mt-2">
        Built with ❤️ by Ebuka Henry using React & Tailwind CSS. All rights reserved. 
      </p>
      <p className="text-sm">
        © {new Date().getFullYear()} 
      </p>
    </footer>
  );
}

export default Footer;
