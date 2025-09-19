import React, { useState, useEffect, useCallback } from 'react';
import FactCard from '../components/FactCard';
import FactButton from '../components/FactButton';

const FactViewer = () => {
  const [fact, setFact] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFact = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('https://catfact.ninja/fact');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setFact(data.fact);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Could not fetch a cat fact. Please try again! Error: ${errorMessage}`);
      console.error("Error fetching cat fact:", e);
    } finally {
      setIsLoading(false);
    }
  }, []); // Empty dependency array means this function is created only once.

  // Fetch a fact on initial component mount
  useEffect(() => {
    fetchFact();
  }, [fetchFact]); // fetchFact is stable due to useCallback

  return (
    <div>
      <FactCard fact={fact} isLoading={isLoading} error={error} />
      <FactButton onClick={fetchFact} disabled={isLoading} />
    </div>
  );
};

export default FactViewer;
