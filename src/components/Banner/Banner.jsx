import React from "react";
import Background from "../../assets/Banner-min.jpg"

const Banner = () => {
  return (
    <div className="mb-20">
      <div
        className="hero min-h-screen h-1/2 relative"
        style={{
          backgroundImage:
            `url(${Background})`,
        }}
      >
        <div className="text-white w-2xl absolute left-20">
            <h2 className="font-medium text-5xl mb-6">Bid on Unique Items from Around the World</h2>
            <p className="text-xl font-extralight mb-6">Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions</p>
            <button className="btn rounded-4xl text-lg font-regular">Explore Auctions</button>
        </div>
        
      </div>
    </div>
  );
};

export default Banner;
