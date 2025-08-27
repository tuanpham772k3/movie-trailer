import { useContext } from "react";
import { MovieContext } from "../context/MovieProvider";
import "react-multi-carousel/lib/styles.css";

const MovieSearch = ({ title, data }) => {
    const { handleTrailer } = useContext(MovieContext);

    return (
        <div className="p-10">
            <h2 className="text-white text-xl uppercase font-medium mb-6">
                {title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
                {/* movie item */}
                {data &&
                    data.map((item) => (
                        <div
                            key={item.id}
                            className="w-[200px] h-[300px] relative overflow-hidden cursor-pointer group"
                            onClick={() => handleTrailer(item.id)}
                        >
                            <div className="group-hover:scale-108 transition-transform duration-300 ease-in-out w-full h-full">
                                <div className="absolute w-full h-full bg-black/20" />
                                <img
                                    src={`${import.meta.env.VITE_IMG_URL}${item.poster_path}`}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute bottom-4 left-2">
                                    <p className="text-white uppercase">
                                        {item.title || item.original_title}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default MovieSearch;
