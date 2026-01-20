import React from 'react'
import Hero from '../components/Hero';
import LatestCollection from '../components/LatestCollection';
import BestSeller from '../components/BestSeller';
import Collections from './Collections';

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestCollection />
      <BestSeller />  
      <Collections /> 
    </div>
  )
}

export default Home
