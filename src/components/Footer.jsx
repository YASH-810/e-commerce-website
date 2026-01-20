import React from "react";
import {assets} from "../assets/assets";
const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={assets.logo} alt="" className="mb-5 w-32"/>
            <p className="w-full md:w-2/3 text-grey-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae reprehenderit, illo doloribus porro commodi placeat soluta incidunt maxime repellat nobis.
            </p>
        </div>
        <div>
            <p className="text-xl font-medium mb-5">COMPANY</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>Home</li>
                <li>About Us</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div>
            <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>+91 921212XXX</li>
                <li>contact@gmail.com</li>
            </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">Copyrigth 2024@ saitodekar-jewelers.com - All Right Reserved.</p>
      </div>
    </div>

  );
};

export default Footer;
