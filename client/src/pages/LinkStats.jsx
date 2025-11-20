import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

const LinkStats = ({ apiUrl }) => {
  const { code } = useParams(); // Get the code from the URL path
  const [linkData, setLinkData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError(null);
      try {
        // GET /api/links/:code
        const response = await axios.get(`${apiUrl}/api/links/${code}`);
        setLinkData(response.data);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setError(`Link with code "${code}" not found.`);
        } else {
          setError('Failed to fetch link statistics.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [code, apiUrl]);

  if (loading) {
    return <div className="text-center text-xl p-10">Loading statistics...</div>;
  }

  if (error) {
    return (
      <div className="text-center p-10 bg-red-100 text-red-700 rounded-lg border-l-4 border-red-500">
        <h1 className="text-3xl font-bold mb-4">Error</h1>
        <p className="text-lg">{error}</p>
        <Link to="/" className="text-indigo-600 hover:underline mt-4 block">Go back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 shadow-2xl rounded-xl max-w-2xl mx-auto border-t-8 border-indigo-600">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Stats for /<span className="text-indigo-600">{linkData.shortCode}</span></h1>
      
      <div className="space-y-4">
        <StatItem label="Original URL" value={linkData.targetURL} isUrl={true} />
        <StatItem label="Total Clicks" value={linkData.totalClicks} />
        <StatItem label="Created On" value={formatDate(linkData.createdAt)} />
        <StatItem label="Last Clicked" value={formatDate(linkData.lastClicked)} />
      </div>

      <div className="mt-8 text-center">
        <Link to="/" className="inline-block py-2 px-6 bg-indigo-500 text-white font-medium rounded-lg hover:bg-indigo-600 transition">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

// Helper component for consistent styling
const StatItem = ({ label, value, isUrl = false }) => (
    <div className="flex justify-between items-start border-b pb-3 pt-3">
        <span className="text-gray-600 font-medium">{label}:</span>
        {isUrl ? (
            <a 
                href={value} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-indigo-600 hover:underline max-w-xs md:max-w-md break-all text-right"
            >
                {value}
            </a>
        ) : (
            <span className="text-gray-900 font-semibold text-right">{value}</span>
        )}
    </div>
);

export default LinkStats;