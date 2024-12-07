// GroupsPage.tsx
import React, { useState, useEffect } from 'react';
import Group from '../Group/Group';
import './GroupsPage.css';
import SearchIcon from '@mui/icons-material/Search';
import UserService from '../services/user-service'; // Ensure correct path
import userService from '../services/user-service';

// Define the group structure based on the API response
interface GroupType {
  id: number;
  title: string;
  description: string;
  level: string;
  city: string;
  neighborhood: string;
  created_at: string;
  meeting_url: string;
  private: boolean;
  member_count: string;
}

const GroupsPage: React.FC = () => {
  // Define the possible tabs
  type Tab = 'allGroups' | 'myGroups' | 'suggestions' | 'sentRequests';

  const [activeTab, setActiveTab] = useState<Tab>('allGroups');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [groups, setGroups] = useState<GroupType[]>([]); // State to store fetched groups
  const [loading, setLoading] = useState<boolean>(true); // State to track loading status
  const [error, setError] = useState<string | null>(null); // State to track errors

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        setLoading(true);
        setError(null);

        // Retrieve token from localStorage
        const userToken = localStorage.getItem('token');
        console.log("Token from localStorage:", userToken); // Debugging

        if (!userToken) {
          setError('User is not authenticated. Please log in.');
          setLoading(false);
          return;
        }

        let response;
        switch (activeTab) {
          case 'allGroups':
            response = await UserService.fetchAllGroups(userToken);
            break;
          case 'suggestions':
            response = await UserService.fetchAllSuggestionsGroups(userToken);
            break;
          case 'myGroups' :
            response = await userService.fetchMyGroups(userToken);
            break;
          default:
            response = await UserService.fetchAllGroups(userToken);
        }

        console.log("Groups Response:", response.data); // Debugging

        // Adjust based on your API's response structure
        // If the suggestions API returns data in a different format, handle it accordingly
        setGroups(response.data.results || response.data); // Assuming response.data.results contains the groups
        setLoading(false);
      } catch (err: any) {
        console.error("Error fetching groups:", err); // Debugging
        // Handle different error structures if necessary
        setError(err.response?.data?.message || 'Failed to fetch groups. Please try again later.');
        setLoading(false);
      }
    };

    fetchGroups();
  }, [activeTab]); // Re-run when activeTab changes

  // Filter groups based on the search term
  const filteredGroups = groups.filter((group) =>
    group.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="groups-page">
      <div className="header">
        <div className="search-container">
          <SearchIcon className="search-icon" />
          <input
            type="text"
            className="search-bar"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="tabs">
        <div className="tab-buttons">
          <button
            className={`tab ${activeTab === 'allGroups' ? 'active' : ''}`}
            onClick={() => setActiveTab('allGroups')}
          >
            All Groups
          </button>
          <button
            className={`tab ${activeTab === 'myGroups' ? 'active' : ''}`}
            onClick={() => setActiveTab('myGroups')}
          >
            My Groups
          </button>
          <button
            className={`tab ${activeTab === 'suggestions' ? 'active' : ''}`}
            onClick={() => setActiveTab('suggestions')}
          >
            Suggestions
          </button>
          <button
            className={`tab ${activeTab === 'sentRequests' ? 'active' : ''}`}
            onClick={() => setActiveTab('sentRequests')}
          >
            Sent Requests
          </button>
        </div>
        <button className="create-group-button">Create Group</button>
      </div>
      <div className="group-list">
        {loading && <p>Loading groups...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && filteredGroups.length === 0 && <p>No groups found.</p>}
        {!loading &&
          !error &&
          filteredGroups.map((group) => (
            <Group
              key={group.id}
              id={group.id}
              name={group.title} // Display the title as the group name
              lastMessage={group.description} // Use the description as the last message
              time={new Date(group.created_at).toLocaleString()} // Format the creation date
              avatarUrl="https://mr.assets.gameloft.com/images/hi-res/section3/minion-bob.png" // Placeholder avatar
            />
          ))}
      </div>
    </div>
  );
};

export default GroupsPage;