// GroupsPage.tsx
import React, { useState, useEffect, useCallback } from 'react';
import Group from '../Group/Group';
import './GroupsPage.css';
import SearchIcon from '@mui/icons-material/Search';
import UserService from '../services/user-service'; // Ensure correct path
import { debounce } from 'lodash';
import {
  CircularProgress,
} from "@mui/material";

// Define the group structure based on the API response
interface GroupType {
  id: number;
  title: string;
  description: string;
  level: string;
  city: string | null;
  neighborhood: string | null;
  created_at: string;
  meeting_url: string;
  private: boolean;
  member_count: string;
}

// Define the possible tabs
type Tab = 'allGroups' | 'myGroups' | 'suggestions';

const GroupsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('allGroups');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [level, setLevel] = useState<string>(''); // '' represents all levels
  const [groups, setGroups] = useState<GroupType[]>([]); // State to store fetched groups
  const [loading, setLoading] = useState<boolean>(true); // State to track loading status
  const [error, setError] = useState<string | null>(null); // State to track errors

  // Debounce the search input to prevent excessive API calls
  const debouncedSearchTerm = useCallback(
    debounce((value: string) => {
      setSearchTerm(value);
      console.log("Debounced Search Term:", value); // Debugging
    }, 300),
    []
  );

  // Handler for changing tabs
  const handleTabChange = (tab: Tab) => {
    console.log("Tab changed from", activeTab, "to", tab); // Debugging
    setActiveTab(tab);
    if (tab !== 'allGroups' && tab !== 'myGroups') {
      setLevel(''); // Reset level if the new tab doesn't support it
      console.log("Level reset due to tab change"); // Debugging
    }
  };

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
          console.warn("User token missing.");
          return;
        }

        let response;
        const params: Record<string, any> = {
          ordering: '-member_count',
        };

        // Conditionally add search term if your API supports it
        if (searchTerm.trim()) {
          params.search = searchTerm.trim();
          console.log("Added search term to params:", params.search); // Debugging
        }

        // Conditionally add level only for tabs that support it
        if ((activeTab === 'allGroups' || activeTab === 'myGroups') && level) {
          params.level = level; // Ensure this matches backend expectations
          console.log("Added level to params:", params.level); // Debugging
        } else if ((activeTab === 'allGroups' || activeTab === 'myGroups') && !level) {
          console.log("Level filter not applied (all levels)"); // Debugging
        }

        console.log("Constructed API Request Params:", params); // Debugging

        switch (activeTab) {
          case 'allGroups':
            response = await UserService.fetchAllGroups(userToken, params);
            break;
          case 'suggestions':
            response = await UserService.fetchAllSuggestionsGroups(userToken);
            break;
          case 'myGroups':
            response = await UserService.fetchMyGroups(userToken, params);
            break;
          default:
            throw new Error('Unknown tab selected.');
        }

        console.log("API Response Data:", response.data); // Debugging

        // Adjust based on your API's response structure
        if (response.data.results) {
          setGroups(response.data.results);
        } else {
          setGroups(response.data);
        }

        setLoading(false);
      } catch (err: any) {
        console.error("Error fetching groups:", err); // Debugging
        // Handle different error structures if necessary
        setError(err.response?.data?.message || 'Failed to fetch groups. Please try again later.');
        setLoading(false);
      }
    };

    fetchGroups();
  }, [activeTab, level, searchTerm]); // Dependencies

  // Since searchTerm and level are handled via API, no need for frontend filtering
  const filteredGroups = groups;

  return (
    <div className="groups-page">
      <div className="header">
        <div className="filters">
          <div className="search-container">
            <SearchIcon className="search-icon" />
            <input
              type="text"
              className="search-bar"
              placeholder="Search"
              onChange={(e) => {
                debouncedSearchTerm(e.target.value);
                console.log("Search input changed to:", e.target.value); // Debugging
              }}
            />
          </div>

          {/* Conditionally render level filter only if the active tab supports it */}
          {(activeTab === 'allGroups' || activeTab === 'myGroups') && (
            <div className="level-filter">
              <label htmlFor="level-select">Level:</label>
              <select
                id="level-select"
                value={level}
                onChange={(e) => {
                  setLevel(e.target.value);
                  console.log("Level selected:", e.target.value); // Debugging
                }}
              >
                
                <option value="">All Levels</option>
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
                <option value="C1">C1</option>
                <option value="C2">C2</option>
              </select>
            </div>
            
          )}
        </div>
      </div>
      <div className="tabs">
        <div className="tab-buttons">
          <button
            className={`tab ${activeTab === 'allGroups' ? 'active' : ''}`}
            onClick={() => handleTabChange('allGroups')}
          >
            All Groups
          </button>
          <button
            className={`tab ${activeTab === 'myGroups' ? 'active' : ''}`}
            onClick={() => handleTabChange('myGroups')}
          >
            My Groups
          </button>
          <button
            className={`tab ${activeTab === 'suggestions' ? 'active' : ''}`}
            onClick={() => handleTabChange('suggestions')}
          >
            Suggestions
          </button>
        </div>
        <button className="create-group-button">Create Group</button>
      </div>
      <div className="group-list">
        {loading && <p className="circular_progress"><CircularProgress className="Circular" /></p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && filteredGroups.length === 0 && <p>No groups found.</p>}
        {!loading &&
          !error &&
          filteredGroups.map((group) => (
            <Group
              key={group.id}
              id={group.id}
              name={group.title}
              lastMessage={group.description}
              time={new Date(group.created_at).toLocaleString()}
              avatarUrl="https://mr.assets.gameloft.com/images/hi-res/section3/minion-bob.png"
            />
          ))}
      </div>
    </div>
  );
};

export default GroupsPage;