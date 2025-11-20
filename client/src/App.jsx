import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import LinkStats from './pages/LinkStats';
import Header from './components/Header';
import Footer from './components/Footer';

// Define the base URL for the backend
const API_URL = ""; 

function App() {
  return (
    <Router>
      {/* min-h-screen flex flex-col || w-full h-full bg-gray-50 text-gray-800 pt-10 */}
      <div className="w-screen h-screen bg-gray-50 text-gray-800 overflow-x-hidden"> 
        <Header />
        <main className="flex-grow container mx-auto p-4 md:p-8">
          <Routes>
            {/* Dashboard (list, add, delete) -> Path: / */}
            <Route path="/" element={<Dashboard apiUrl={API_URL} />} />
            
            {/* Stats for a single code -> Path: /code/:code */}
            <Route path="/code/:code" element={<LinkStats apiUrl={API_URL} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
