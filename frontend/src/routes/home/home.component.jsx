
// import { useContext, useEffect, useState } from "react";

import SearchBar from "../../components/searchBar/searchbar.component";

import MyAnalyticsBar from '../../components/analyticsDashboard/analyticsBar.component'

import TopCard from '../../components/TopCard/TopCard.component'

// const baseUrl = process.env.REACT_APP_BASE_URL;


const Home = () => {

  return (
    <div className="Home">
      <SearchBar/>
      <MyAnalyticsBar/>
      <TopCard/>
    </div >
    );
};

export default Home;