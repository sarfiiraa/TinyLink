import axios from 'axios';
import { Link } from 'react-router-dom';

const truncateUrl = (url) => {
  return url.length > 50 ? url.substring(0, 47) + '...' : url;
};

const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    // Simple formatting for readability
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

const LinksTable = ({ links, apiUrl, onLinkDeleted }) => {
    
    // --- Delete Logic ---
    const handleDelete = async (code) => {
        if (!window.confirm(`Are you sure you want to delete the link with code: ${code}?`)) {
            return;
        }

        try {
            // DELETE /api/links/:code
            await axios.delete(`${apiUrl}/api/links/${code}`);
            onLinkDeleted(code); // Update the list in the parent Dashboard component
        } catch (error) {
            console.error('Deletion failed:', error);
            alert('Failed to delete link. Check console for details.');
        }
    };

    // --- Copy Logic ---
    const handleCopy = (code) => {
        const shortUrl = `https://tiny-link-tln3.vercel.app/${code}`;
        navigator.clipboard.writeText(shortUrl);
        alert(`Copied: ${shortUrl}`);
    };

    return (
        <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Short Code</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target URL</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clicks</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Clicked</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {links.map((link) => (
                        <tr key={link.shortCode}>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-indigo-600">
                                    {link.shortCode}
                                    <button 
                                        onClick={() => handleCopy(link.shortCode)}
                                        className="ml-2 text-gray-500 hover:text-indigo-500 transition"
                                        title="Copy Short URL"
                                    >
                                        📋
                                    </button>
                                </div>
                                <Link to={`/code/${link.shortCode}`} className="text-xs text-indigo-400 hover:underline">View Stats</Link>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900" title={link.targetURL}>
                                {truncateUrl(link.targetURL)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {link.totalClicks}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {formatDate(link.lastClicked)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                    onClick={() => handleDelete(link.shortCode)}
                                    className="text-red-600 hover:text-red-900 transition duration-150"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default LinksTable;