import Header from "./components/Header";
import StreakCard from "./components/StreakCard";
import ChallengeCard from "./components/ChallengeCard";
import Achievements from "./components/Achievements";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <StreakCard />
      <ChallengeCard />
      <Achievements />
    </div>
  );
}

export default App;