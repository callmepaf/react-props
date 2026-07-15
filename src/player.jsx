function Player({ name, team, position, age, goals, imageUrl, assists, redCards, yellowCards }) {
    return (
        <div className="max-w-xs rounded-xl overflow-hidden shadow-lg bg-white border border-gray-200 hover:shadow-xl transition-shadow duration-300">
            <img src={imageUrl} alt={name} className="w-full h-56 object-cover" />
            <div className="p-4">
                <h2 className="text-xl font-bold text-gray-800 mb-1">{name}</h2>
                <p className="text-sm text-gray-500 mb-3">{team} · {position}</p>
                <div className="grid grid-cols-2 gap-2 border-t pt-3 mt-3">
                    <span className="text-sm text-gray-600">{age} years old</span>
                    <span className="text-sm font-semibold text-purple-600">{goals} goals</span>
                    <span className="text-sm font-semibold text-green-600">{assists} assists</span>
                    <span className="text-sm font-semibold text-red-600">{redCards} red cards</span>
                    <span className="text-sm font-semibold text-yellow-600">{yellowCards} yellow cards</span>
                </div>
            </div>
        </div>
    )
}

export default Player;