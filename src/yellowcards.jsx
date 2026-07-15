import players from './player.js'
import Player from './player.jsx'


function YellowCard() {
    const sortedPlayers = [...players].filter((player) => player.yellowCards > 0);
    return (
        <div className="player-list flex flex-wrap gap-6 justify-center p-6">
            {sortedPlayers.map((player, index) => (
                <Player key={index} {...player} />
            ))}
        </div>
    )
}

export default YellowCard;