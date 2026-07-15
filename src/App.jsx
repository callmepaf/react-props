import Button from './buttons.jsx';
import PlayerList from './playerList.jsx'
import { useState } from 'react'
import Scorers from './scorers.jsx'
import Passers from './passers.jsx'
import RedCards from './redcards.jsx'
import YellowCards from './yellowcards.jsx'

function App() {
  const [activeView, setActiveView] = useState('all')

  function renderView() {
    if (activeView === 'scorers') return <Scorers />
    if (activeView === 'passers') return <Passers />
    if (activeView === 'redCards') return <RedCards />
    if (activeView === 'yellowCards') return <YellowCards />
    return <PlayerList />
  }

  return (
    <div className="App mt-8">
      <h1 className="text-4xl font-bold w-50% bg-primary-300 flex text-center justify-center p-4 rounded-lg mx-auto mb-8">Football Player Stats</h1>
      <Button onSelect={setActiveView} />
      {renderView()}
    </div>
  )
}

export default App;