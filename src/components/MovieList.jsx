import { useContext } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { MovieContext } from "../context/MovieProvider";

const responsive = {
    superLargeDesktop: {
        // the naming can be any, depends on you.
        breakpoint: { max: 4000, min: 3000 },
        items: 5,
    },
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 5,
    },
    tablet: {
        breakpoint: { max: 1024, min: 464 },
        items: 2,
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
    },
};

const MovieList = ({ title, data }) => {
    const { handleTrailer } = useContext(MovieContext);

    return (
        <div className="p-10">
            <h2 className="uppercase text-white text-xl font-medium mb-6">
                {title}
            </h2>
            <Carousel
                responsive={responsive}
                className="flex items-center space-x-6"
            >
                {/* movie item */}
                {data &&
                    data.length > 0 &&
                    data.map((item) => (
                        <div
                            key={item.id}
                            className="w-[200px] h-[300px] relative overflow-hidden cursor-pointer group"
                            onClick={() => handleTrailer(item.id)}
                        >
                            <div className="group-hover:scale-105 transition-transform duration-300 ease-in-out w-full h-full">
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
            </Carousel>
        </div>
    );
};

export default MovieList;
