import React from 'react';
import Header from './components/AppHeaderAndFooter/Header';
import Footer from './components/AppHeaderAndFooter/Footer';
import Homepage from './components/HomeView/HomeView';

const App = () => {
  return (
    <div>
      <Header />
      <Homepage />
      {/* Add main content here */}
      <Footer />
      
    </div>
  );
}

export default App;
