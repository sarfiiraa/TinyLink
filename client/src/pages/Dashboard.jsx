import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LinkForm from '../components/LinkForm';
import LinksTable from '../components/LinksTable';

const Dashboard = ({ apiUrl }) => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLinks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${apiUrl}/api/links`);
      setLinks(response.data);
    } catch (err) {
      setError("Failed to fetch links. Is the backend running?");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleLinkCreated = (newLink) => {
    // Add new link to the top of the list
    setLinks([newLink, ...links]);
  };

  const handleLinkDeleted = (deletedCode) => {
    // Remove deleted link from the list
    setLinks(links.filter(link => link.shortCode !== deletedCode));
  };
  
  return (
    <div className="space-y-10">
      <h1 className="text-4xl font-extrabold text-gray-900">TinyLink Dashboard</h1>

      <LinkForm apiUrl={apiUrl} onLinkCreated={handleLinkCreated} />

      <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Links</h2>
      
      {loading ? (
        <div className="text-center p-8 bg-white shadow rounded-lg">Loading links...</div>
      ) : error ? (
        <div className="text-center p-8 bg-red-100 text-red-700 shadow rounded-lg border-l-4 border-red-500">{error}</div>
      ) : links.length === 0 ? (
        <div className="text-center p-8 bg-yellow-50 shadow rounded-lg border-l-4 border-yellow-500">
          No links created yet. Use the form above to get started!
        </div>
      ) : (
        <LinksTable 
          links={links} 
          apiUrl={apiUrl} 
          onLinkDeleted={handleLinkDeleted} 
        />
      )}
    </div>
  );
};

export default Dashboard;