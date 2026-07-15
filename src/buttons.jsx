


function Button({ onSelect }) {
    return (
        <div className ="flex items-center text-center justify-center gap-4 mt-7">
        <button className="border bg-blue-500 rounded-full w-35 hover:bg-blue-400  cursor-pointer" onClick={() => onSelect('scorers')}>Best scrorers</button>
        <button className="border bg-green-500 rounded-full w-35 hover:bg-green-400 cursor-pointer" onClick={() => onSelect('passers')}>Best passers</button>
        <button className="border bg-red-500 rounded-full w-35 hover:bg-red-400 cursor-pointer" onClick={() => onSelect('redCards')}>Red cards</button>
        <button className="border bg-yellow-500 rounded-full w-35 hover:bg-yellow-400 cursor-pointer" onClick={() => onSelect('yellowCards')}>yellow cards</button>
        </div>
    )}

    export default Button;
