import players from './player.js'
import Player from './player.jsx'





function Scorer() {
     const sortedPlayers = [...players].sort((a, b) => b.goals - a.goals);
    return (
        <div className="player-list flex flex-wrap gap-6 justify-center p-6">
            {sortedPlayers.map((player, index) => (
                <Player key={index} {...player} />
            ))}
        </div>
    )
}

export default Scorer;