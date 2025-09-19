import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div>
      <h2>About This App</h2>
      <p>
        This is a fun little application built with React that shows you random, interesting facts about cats.
      </p>
      <p>
        It uses the Cat Fact Ninja API to fetch data and demonstrates the use of React Hooks, custom components, and client-side routing with React Router.
      </p>
      <Link to="/">
        <button>Show Me a Fact!</button>
      </Link>
    </div>
  );
};

export default LandingPage;
