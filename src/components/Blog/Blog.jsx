import React, { useState } from "react";
import { MdFavorite } from "react-icons/md";

const Blog = ({ blog, handleBookMark, bookMarked, handleRemoveByFavBtn }) => {
  const [favorite, setFavorite] = useState(false);

 
  // console.log());
  const thisHave = bookMarked.some(book => book.id === blog.id)

  return (
    <div>
      <div className="card bg-gray-100 h-full shadow-sm">
        <figure className="h-49">
          <img
            src={blog.image}
            alt="react project picture will come after connect of internet"
          />
        </figure>
        <div className="card-body">
          <div className="flex">
            <button
              onClick={() => {
                handleBookMark(blog, favorite);
                handleRemoveByFavBtn(favorite, blog.id);
              }}
            >
              <a href="">
                <MdFavorite
                  size={20}
                  color="gray"
                  onClick={(e) => {
                    e.preventDefault();
                    setFavorite(!favorite);
                  }}
                  style={{ color: favorite && thisHave ? "red" : "" }}
                />
              </a>
            </button>
          </div>
          <p className="text-start text-lg font-semibold">{blog.title}</p>
          <div className="flex justify-between">
            <div className="">{blog.timeLeft}</div>
            <div className="font-semibold">$ {blog.currentBidPrice}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
