import React from "react";
import Screen from "./Screen";

const Headings = ({ title, subTitle }) => {
  return (
   
      <div className="mx-w-6xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl lg:text-3xl mb-2 text-center mb-2 text-gray-800 font-bold">
          {title}
        </h1>
        <p className="text-center text-geay-600 mb-6"> {subTitle}</p>
        <Screen />
      </div>
  );
};

export default Headings;
