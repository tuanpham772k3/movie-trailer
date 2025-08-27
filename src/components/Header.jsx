import { useState } from "react";

const Header = ({ onSearch }) => {
    const [searchValue, setSearchValue] = useState("");

    return (
        <div className="p-4 bg-black flex justify-between items-center">
            <div className="flex items-center space-x-6">
                <h1 className="text-[30px] leading-none uppercase font-bold text-red-700">
                    Movie
                </h1>
                <nav className="flex items-center space-x-4">
                    <a href="" className="text-white">
                        Home
                    </a>
                    <a href="" className="text-white">
                        About
                    </a>
                    <a href="" className="text-white">
                        Contact
                    </a>
                </nav>
            </div>
            <div className="flex justify-center items-center space-x-4">
                <input
                    type="text"
                    placeholder="Search"
                    className="p-2 bg-white text-black rounded-sm"
                    onChange={(e) => setSearchValue(e.target.value)}
                />
                <button
                    className="px-2 py-1 bg-red-700 text-white rounded-sm cursor-pointer hover:bg-red-800"
                    onClick={() => onSearch(searchValue)}
                >
                    Search
                </button>
            </div>
        </div>
    );
};

export default Header;
