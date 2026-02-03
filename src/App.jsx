import { useState } from 'react';
import MobileFrame from './components/MobileFrame';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import CirclesScreen from './screens/CirclesScreen';
import LiveScreen from './screens/LiveScreen';
import ProfileScreen from './screens/ProfileScreen';

function App() {
  const [activeTab, setActiveTab] = useState('circles');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayedTab, setDisplayedTab] = useState('circles');

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;

    setIsTransitioning(true);

    // Quick fade out
    setTimeout(() => {
      setDisplayedTab(tab);
      setActiveTab(tab);
      // Fade in new content
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 150);
  };

  const renderScreen = () => {
    switch (displayedTab) {
      case 'circles':
        return <CirclesScreen />;
      case 'live':
        return <LiveScreen />;
      case 'explore':
        return <HomeScreen onNavigate={handleTabChange} />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <CirclesScreen />;
    }
  };

  return (
    <MobileFrame>
      <div className="relative h-full bg-calm-navy-dark">
        {/* Screen Content with transition */}
        <div
          className={`h-full transition-opacity duration-150 ease-out ${
            isTransitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {renderScreen()}
        </div>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </div>
    </MobileFrame>
  );
}

export default App;
