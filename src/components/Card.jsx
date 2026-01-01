const Card = (props) => {
    return (
        <div className=" w-3xs m-3 rounded flex flex-col p-4 items-center gap-3 bg-white text-black">
            <h2 className="text-3xl font-semibold">{props.elem.name}</h2>
            <div className="w-25 h-25 rounded-[50%] overflow-hidden object-cover object-center">
                <img src={props.elem.imageUrl} />
            </div>
            <h3 className="font-semibold text-xl text-blue-700">
                {props.elem.role}
            </h3>
            <p className="text-center">{props.elem.desc}</p>
            <button
                className="rounded p-2 bg-red-600 text-white font-semibold cursor-pointer"
                onClick={() => {
                    props.deleteHandler(props.idx);
                }}
            >
                Remove
            </button>
        </div>
    );
};

export default Card;
