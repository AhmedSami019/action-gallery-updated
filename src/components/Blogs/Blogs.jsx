import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';

const Blogs = ({handleBookMark, bookMarked, handleRemoveByFavBtn}) => {

    const [blogs, setBlogs] = useState([])

    useEffect(()=>{
        fetch("blogs.json")
        .then(res => res.json())
        .then(data => setBlogs(data))
    },[])

    // console.log(blogs);
    return (
        <div className='bg-white rounded-2xl'>
            <div className="all-blog grid grid-cols-3 gap-2 p-3">
                {
                    blogs.map((blog)=><Blog key={blog.id} blog={blog} handleRemoveByFavBtn={handleRemoveByFavBtn} handleBookMark={handleBookMark} bookMarked={bookMarked}></Blog>)
                }
            </div>
        </div>
    );
};

export default Blogs;