import React, { useState, useEffect, useCallback } from 'react';
import Group from '../Group/Group';
import './GroupsPage.css';
import SearchIcon from '@mui/icons-material/Search';
import ArrowBackIcon from '@mui/icons-material/ArrowBack'; // Import for previous icon
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'; // Import for next icon
import UserService from '../services/user-service';
import { debounce } from 'lodash';
import CreatGroup from '../CreatGroup/CreatGroup';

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

type Tab = 'allGroups' | 'myGroups' | 'suggestions';

const GroupsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('allGroups');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [level, setLevel] = useState<string>('');
  const [groups, setGroups] = useState<GroupType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1); // State for current page
  const [hasMoreGroups, setHasMoreGroups] = useState<boolean>(true); // Flag to check if there are more groups

  const debouncedSearchTerm = useCallback(
    debounce((value: string) => {
      setSearchTerm(value);
    }, 300),
    []
  );

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset the page number to 1 when changing tabs
  };

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        setLoading(true);
        setError(null);
        const userToken = localStorage.getItem('token');

        if (!userToken) {
          setError('User is not authenticated. Please log in.');
          setLoading(false);
          return;
        }

        let response;
        const params: Record<string, any> = {
          ordering: '-member_count',
          page: currentPage, // Here we set the current page number
          page_size: 1, // Set the page size to 1
        };

        if (searchTerm.trim()) {
          params.search = searchTerm.trim();
        }

        if ((activeTab === 'allGroups' || activeTab === 'myGroups') && level) {
          params.level = level;
        }

        // Call the API with the constructed params
        switch (activeTab) {
          case 'allGroups':
            response = await UserService.fetchAllGroups(userToken, params); // API call with params
            break;
          case 'suggestions':
            response = await UserService.fetchAllSuggestionsGroups(userToken);
            break;
          case 'myGroups':
            response = await UserService.fetchMyGroups(userToken, params); // API call with params
            break;
          default:
            throw new Error('Unknown tab selected.');
        }

        if (response.data.results) {
          setGroups(response.data.results);
          // Check if there are more groups available
          setHasMoreGroups(response.data.results.length > 0); // Set hasMoreGroups based on results
        } else {
          setGroups(response.data);
          setHasMoreGroups(false); // No more groups available
        }

        setLoading(false);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch groups. Please try again later.');
        setLoading(false);
      }
    };

    fetchGroups();
  }, [activeTab, level, searchTerm, currentPage]); // Include currentPage in the dependencies

  const goToNextPage = () => {
    if (hasMoreGroups) {
      setCurrentPage((prev) => prev + 1); // Increment page number only if more groups are available
    }
  };

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1)); // Decrement page number, ensuring it doesn't go below 1
  };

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
              }}
            />
          </div>
          {(activeTab === 'allGroups' || activeTab === 'myGroups') && (
            <div className="level-filter">
              <label htmlFor="level-select">Level:</label>
              <select
                id="level-select"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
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
        <CreatGroup />
      </div>
      <div className="group-list">
        {loading && <p>Loading groups...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && groups.length === 0 && <p>No groups found.</p>}
        {!loading &&
          !error &&
          groups.map((group) => (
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
      <div className="pagination" style={{ textAlign: 'center', marginTop: '20px' }}>
        <button
          onClick={goToPreviousPage}
          disabled={currentPage === 1} // Disable if on the first page
          style={{ border: 'none', background: 'none', cursor: 'pointer' }}
        >
          <ArrowBackIcon style={{ fontSize: '24px', color: currentPage === 1 ? '#ccc' : '#000' }} />
        </button>
        <span style={{ margin: '0 15px' }}>Page {currentPage}</span>
        <button
          onClick={goToNextPage}
          disabled={!hasMoreGroups} // Disable if there are no more groups
          style={{ border: 'none', background: 'none', cursor: 'pointer' }}
        >
          <ArrowForwardIcon style={{ fontSize: '24px', color: !hasMoreGroups ? '#ccc' : '#000' }} />
        </button>
      </div>
    </div>
  );
};

export default GroupsPage;