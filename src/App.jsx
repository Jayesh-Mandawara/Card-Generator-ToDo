import { useState } from "react";
import Card from "./components/Card";

const App = () => {
    const [name, setName] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [role, setRole] = useState("");
    const [desc, setDesc] = useState("");

    const [allUsers, setAllUsers] = useState([]);

    const deleteHandler = (idx) => {
        const copyUsers = [...allUsers];
        copyUsers.splice(idx, 1);
        setAllUsers(copyUsers);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name);
        setName("");
        setImageUrl("");
        setRole("");
        setDesc("");

        const oldUsers = [...allUsers];
        oldUsers.push({ name, imageUrl, role, desc });

        setAllUsers(oldUsers);

        console.log(oldUsers);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white px-6 py-4 w-full">
            <form
                onSubmit={(e) => {
                    handleSubmit(e);
                }}
                className="flex flex-wrap items-end gap-4 border-b border-gray-700 pb-4"
            >
                <div className="flex flex-col gap-1 w-[49%]">
                    <label className="text-sm text-gray-400">Name:</label>
                    <input
                        value={name}
                        type="text"
                        className="bg-gray-800 border border-gray-600 rounded px-3 py-2 focus:outline-none focus:border-emerald-500"
                        placeholder="Enter you name here..."
                        onChange={(e) => {
                            setName(e.target.value);
                        }}
                    />
                </div>

                <div className="flex flex-col gap-1 w-[49%]">
                    <label className="text-sm text-gray-400">Image URL:</label>
                    <input
                        value={imageUrl}
                        type="text"
                        className="bg-gray-800 border border-gray-600 rounded px-3 py-2 focus:outline-none focus:border-emerald-500"
                        placeholder="Enter you image URL here..."
                        onChange={(e) => {
                            setImageUrl(e.target.value);
                        }}
                    />
                </div>

                <div className="flex flex-col gap-1 w-[49%]">
                    <label className="text-sm text-gray-400">Role:</label>
                    <input
                        value={role}
                        type="text"
                        className="bg-gray-800 border border-gray-600 rounded px-3 py-2 focus:outline-none focus:border-emerald-500"
                        placeholder="Enter you role here..."
                        onChange={(e) => {
                            setRole(e.target.value);
                        }}
                    />
                </div>

                <div className="flex flex-col gap-1 w-[49%]">
                    <label className="text-sm text-gray-400">
                        Description:
                    </label>
                    <input
                        value={desc}
                        type="text"
                        className="bg-gray-800 border border-gray-600 rounded px-3 py-2 focus:outline-none focus:border-emerald-500"
                        placeholder="Enter you description here..."
                        onChange={(e) => {
                            setDesc(e.target.value);
                        }}
                    />
                </div>

                <button
                    type="submit"
                    className="bg-emerald-600 cursor-pointer hover:bg-emerald-700 transition px-5 py-2 rounded font-semibold w-full"
                >
                    Generate Card!
                </button>
            </form>

            <div className="flex flex-wrap justify-center">
                {allUsers.map((elem, idx) => {
                    return (
                        <div key={idx}>
                            <Card elem={elem} idx={idx} deleteHandler={deleteHandler} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default App;
