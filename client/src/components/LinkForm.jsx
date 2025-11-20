import React, { useState } from 'react';
import axios from 'axios';
import * as validUrl from 'valid-url';

const LinkForm = ({ apiUrl, onLinkCreated }) => {
  const [longURL, setLongURL] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Regex: 6 to 8 alphanumeric characters
  const CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Frontend validation
    if (!validUrl.isUri(longURL)) {
      return setError("Please enter a valid target URL.");
    }
    if (customCode && !CODE_REGEX.test(customCode)) {
      return setError("Custom code must be 6-8 alphanumeric characters.");
    }

    setLoading(true);

    try {
      const response = await axios.post(`${apiUrl}/api/links`, {
        targetURL: longURL,
        customCode: customCode || undefined,
      });

      // Success
      setSuccess(true);
      setLongURL('');
      setCustomCode('');
      onLinkCreated(response.data); // Update dashboard table
      
    } catch (err) {
      if (err.response && err.response.status === 409) {
        // Automated Test 2: duplicate codes return 409
        setError("This custom code is already taken. Please choose another.");
      } else {
        setError("Failed to create link. Server error or network issue.");
      }
    } finally {
      setLoading(false);
      // Clear success message after a few seconds
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="bg-white p-6 shadow-xl rounded-lg mb-8 border-t-4 border-indigo-500">
      <h3 className="text-2xl font-semibold mb-4 text-indigo-700">Create a New TinyLink</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="longURL" className="block text-sm font-medium text-gray-700">Target URL (Required)</label>
          <input
            id="longURL"
            type="url"
            value={longURL}
            onChange={(e) => setLongURL(e.target.value)}
            placeholder="https://your-very-long-url.com/path"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="customCode" className="block text-sm font-medium text-gray-700">
            Custom Code (Optional, 6-8 chars)
          </label>
          <input
            id="customCode"
            type="text"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
            placeholder="e.g., docs (must be unique)"
            maxLength={8}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        {/* State Feedback */}
        {error && (
          <p className="text-red-600 font-medium bg-red-50 p-2 rounded-md border border-red-200">{error}</p>
        )}
        {success && (
          <p className="text-green-600 font-medium bg-green-50 p-2 rounded-md border border-green-200">
            ✅ Link created successfully!
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !longURL}
          className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-white font-medium transition duration-150 
            disabled:opacity-100 disabled:bg-indigo-400
            ${loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'}`}
        >
          {loading ? 'Shortening...' : 'Create TinyLink'}
        </button>
      </form>
    </div>
  );
};

export default LinkForm;