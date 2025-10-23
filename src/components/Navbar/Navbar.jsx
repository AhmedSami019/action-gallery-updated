import React from "react";

const Navbar = () => {
  return (
    <div className=" bg-base-100">
      <div className="navbar lg:px-20">
        <div className="navbar-start">
          <a href=""><img src="/src/assets/logo.svg" alt="" /></a>
        </div>

        <div className="navbar-center">
          <ul className="flex gap-10 font-medium text-lg">
            <li><a href="">Home</a></li>
            <li><a href="">Actions</a></li>
            <li><a href="">Categories</a></li>
            <li><a href="">How to works</a></li>
          </ul>
        </div>

        <div className="navbar-end gap-5">

          <button className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />{" "}
              </svg>
              <span className="badge badge-xs badge-primary indicator-item"></span>
            </div>
          </button>

          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src="https://scontent.fdac24-4.fna.fbcdn.net/v/t39.30808-6/464619541_865480199005121_9009118941012390343_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=HR7K0zwBaj0Q7kNvwF4Cm8N&_nc_oc=AdkuU67H66spPwf7mOjjRR14nCC7e7tA3Y3XVcQMI_yKCa8143elg5gOCi1J6_Ynml8&_nc_zt=23&_nc_ht=scontent.fdac24-4.fna&_nc_gid=8U5goltevStzOp0CPfeAQg&oh=00_AfE3S-_qcsr7TRmW33x7OJDE6HtWDddreKsPhTOpxWCGIQ&oe=680203D0" />
            </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
