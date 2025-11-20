import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-indigo-400 text-white shadow-md z-50">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold text-white tracking-wider">
          TinyLink 🔗
        </Link>
        <nav>
          <a 
            href="/healthz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-white hover:text-indigo-200 transition duration-150"
          >
            Health Check
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;