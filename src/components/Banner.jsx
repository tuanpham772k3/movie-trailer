import IconRating from "../assets/rating.png";
import IconRatingHalf from "../assets/rating-half.png";
import ImgTemp from "../assets/temp-1.jpeg";
import IconPlay from "../assets/play-button.png";

const Banner = () => {
    return (
        <div className="w-full h-[700px] bg-banner bg-cover bg-center bg-no-repeat flex justify-between items-center relative">
            <div className="absolute w-full h-full bg-black top-0 left-0 opacity-40" />
            <div className="p-8 w-full h-full flex justify-between items-center space-x-[40px]">
                {/* content */}
                <div className="w-[50%] flex flex-col justify-center items-start space-y-6 z-10">
                    <p className="text-white bg-gradient-to-r from-red-600 to-red-300 py-3 px-6 font-medium flex justify-center items-center">
                        TV Show
                    </p>
                    <h1 className="text-[40px] text-white font-bold ">
                        Nghe nói em thích tôi
                    </h1>
                    <div className="flex justify-center items-center space-x-4">
                        <img
                            src={IconRating}
                            alt="rating"
                            className="h-8 w-8"
                        />
                        <img
                            src={IconRating}
                            alt="rating"
                            className="h-8 w-8"
                        />
                        <img
                            src={IconRating}
                            alt="rating"
                            className="h-8 w-8"
                        />
                        <img
                            src={IconRating}
                            alt="rating"
                            className="h-8 w-8"
                        />
                        <img
                            src={IconRatingHalf}
                            alt="rating half"
                            className="h-8 w-8"
                        />
                    </div>
                    <p className="text-white">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Odio odit doloribus error, quod, facilis repellat totam
                        at nihil placeat tempora officiis sapiente tempore quas
                        a cum suscipit nisi quaerat ratione!, facilis repellat
                        totam at nihil placeat tempora officiis sapiente tempore
                        quas a cum suscipit nisi quaerat ratione!
                    </p>
                    <div className="space-x-6">
                        <button className="py-2 px-4 bg-black text-white font-bold cursor-pointer border-2 border-white">
                            Chi tiết
                        </button>
                        <button className="py-2 px-4 bg-red-500 text-white font-bold cursor-pointer border-2 border-red-500">
                            Xem phim
                        </button>
                    </div>
                </div>
                {/* end-content */}

                {/* image */}
                <div className="w-[50%] flex justify-center">
                    <div className="w-[300px] h-[500px] relative group">
                        <img
                            src={ImgTemp}
                            alt="temp"
                            className="w-full h-full object-cover"
                        />
                        <div className="w-full h-full absolute top-0 left-0 flex justify-center items-center backdrop-blur-xs opacity-0 group-hover:opacity-60 transition-opacity duration-500 ease-in-out">
                            <img
                                src={IconPlay}
                                alt="play button"
                                className="h-20 w-20 z-20 cursor-pointer"
                            />
                        </div>
                    </div>
                </div>
                {/* end-image */}
            </div>
        </div>
    );
};

export default Banner;
