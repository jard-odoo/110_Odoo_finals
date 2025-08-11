
// import { useContext, useEffect, useState } from "react";

import SearchBar from "../../components/searchBar/searchbar.component";

import MyAnalyticsDashboard from '../../components/analyticsDashboard/analyticsDashboard.component'


// const baseUrl = process.env.REACT_APP_BASE_URL;


const Home = () => {

  return (
    <div className="Home">
      <SearchBar/>
      <MyAnalyticsDashboard/>
    </div >
    );
};

export default Home;