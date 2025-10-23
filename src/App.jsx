import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner/Banner";
import Blogs from "./components/Blogs/Blogs";
import Navbar from "./components/Navbar/Navbar";
import Favorites from "./components/Favorites/Favorites";
import { toast } from "react-toastify";
import Footer from "./components/Footer/Footer";

function App() {
  const [bookMarked, setBookMarked] = useState([]);

  const [bidAmount, setBidAmount] = useState(0);

  const handleBookMark = (blog, favorite) => {
    setBookMarked([...bookMarked, blog]);
    !favorite?  toast("☺️ Item added to your Favorite list"): '';
    const bidPrice = blog.currentBidPrice;

    console.log(bidPrice);
     !favorite? setBidAmount(bidPrice + bidAmount): "";
     favorite? setBidAmount(bidAmount - bidPrice): "";
  };

  const handleRemoveMarkedItem = (favorite) => {
    const remainingMarked = bookMarked.filter(
      (item) => item.id !== favorite.id
    );
    setBookMarked(remainingMarked);
    const bidPrice = favorite.currentBidPrice;

    setBidAmount(bidAmount - bidPrice);
  };

  const handleRemoveByFavBtn = (favorite, id) => {
    if (favorite === true) {
      const remainingMarked = bookMarked.filter(
        (item) => item.id !== id
      );
      setBookMarked(remainingMarked);
    }
  };

  return (
    <>
      <Navbar />
      <Banner></Banner>

      <div className="px-20 pb-20">
        <div className="mb-10">
          <h2 className="text-2xl font-medium">Active Auctions</h2>
          <p>Discover and bid on extraordinary items</p>
        </div>

        <div className="main-container flex gap-5 text-center h-lvh">
          <div className="blogs-container w-[70%]">
            <Blogs
              bookMarked={bookMarked}
              handleRemoveByFavBtn={handleRemoveByFavBtn}
              handleBookMark={handleBookMark}
            ></Blogs>
          </div>

          <div className="selected-blogs w-[30%]">
            <Favorites
              bookMarked={bookMarked}
              bidAmount={bidAmount}
              handleRemoveMarkedItem={handleRemoveMarkedItem}
            ></Favorites>
          </div>
        </div>
      </div>

      <Footer></Footer>
    </>
  );
}

export default App;
