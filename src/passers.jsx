import players from './player.js'
import Player from './player.jsx'


function Passer() {
    const sortedPlayers = [...players].filter((player) => player.assists > 0).sort((a, b) => b.assists - a.assists);
    return (
        <div className="player-list flex flex-wrap gap-6 justify-center p-6">
            {sortedPlayers.map((player, index) => (
                <Player key={index} {...player} />
            ))}
        </div>
    )
}

export default Passer;