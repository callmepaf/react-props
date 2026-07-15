import players from './player.js'
import Player from './player.jsx'


function PlayerList() {
    return (
        <div className="player-list flex flex-wrap gap-6 justify-center p-6">
            {players.map((player, index) => (
                <Player key={index} {...player} />
            ))}
        </div>
    )
}

export default PlayerList;