import React from 'react';

const Footer = () => {
    return (
        <div className='bg-white flex flex-col gap-4 items-center justify-center py-25'>
            <img src="/src/assets/logo.svg" alt="" />
            <div className='flex gap-7 text-lg font-medium'>
                <h4>Bid.</h4>
                <h4>Win.</h4>
                <h4>Won.</h4>
            </div>
            <div className='flex gap-7'>
                <p>Home</p>
                <p>Actions</p>
                <p>Categories</p>
                <p>How to works</p>
            </div>
            <p>© 2025 AuctionHub. All rights reserved.f</p>
        </div>
    );
};

export default Footer;