import React from 'react';
import { MdFavoriteBorder } from "react-icons/md";
import Favorite from '../Favorite/Favorite';


const Favorites = ({bookMarked, bidAmount, handleRemoveMarkedItem}) => {



    return (
        <div className='bg-white rounded-2xl'>
            <div className='flex justify-center items-center gap-5 py-5 border-b-2 border-gray-300 bg-white rounded-t-2xl'>
            <MdFavoriteBorder size={25} color='#0095fd' />
            <h2 className='text-2xl font-medium text-[#0095fd]'>Favorite Items</h2>
            </div>
            <div className='border-b-2 border-gray-300'>
                {
                    bookMarked.length === 0 ? 
                    <div className='py-10'>
                        <h3 className='text-xl font-medium mb-5'>No favorites yet</h3>
                        <p className='w-2/3 mx-auto text-gray-400 text-sm'>Click the heart icon on any item to add it to your favorites</p>
                    </div> : <div>
                        {
                        bookMarked.map((favorite)=> <Favorite key={favorite.id} favorite={favorite} 
                        handleRemoveMarkedItem={handleRemoveMarkedItem}></Favorite>)
                    }
                    </div>
                }
            </div>
            <div >
            <h3 className='flex justify-between px-5 py-6'>Total Bids Amount : {bookMarked.length === 0 ? 
                <p className='font-bold'>$ {bidAmount}</p>: 
                <p className='font-bold'>$ {
                    bidAmount
                }</p>}</h3>

            </div>
        </div>
    );
};

export default Favorites;