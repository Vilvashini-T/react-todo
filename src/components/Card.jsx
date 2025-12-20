function Card({title="def title",desc="def desc"}){
    return(
        <div className="min-w-sm bg-slate-100 my-2 p-4 rounded-xl">
            <p className="uppercase font-semibold ">{title}</p>
            <p className="text-gray-600 p-2">{desc}</p>
            <div className="flex justify-end">
                <button className="bg-amber-400 ml-2">Edit</button>
                <button className="bg-red-400 ml-2">Delete</button>
            </div>
        </div>
    )
}
export default Card;