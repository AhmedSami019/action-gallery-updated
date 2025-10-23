import React from 'react';
import { RxCross1 } from "react-icons/rx";

const Favorite = ({favorite, handleRemoveMarkedItem}) => {
    return (
        <div className='p-5 flex items-center gap-3'>
            <div className='w-[100px] h-[70px] overflow-hidden border-2 p-1 rounded-xl'>
                <img className='rounded-xl my-auto ' src={favorite.image} alt="" />
            </div>
            <div className='flex flex-col items-start justify-around'>
                <h4 className='w-50 overflow-hidden whitespace-nowrap text-ellipsis font-medium'>{favorite.title}</h4>
                <p>$ {favorite.currentBidPrice}</p>
                <p>Bids: {favorite.bidsCount}</p>
            </div>
            <div className='mx-auto'>
            <button onClick={()=>handleRemoveMarkedItem(favorite)}>
                <RxCross1 size={26} />
            </button>
            </div>
        </div>
    );
};

export default Favorite;