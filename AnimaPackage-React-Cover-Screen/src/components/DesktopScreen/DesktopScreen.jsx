/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

export const DesktopScreen = ({ className }) => {
  return (
    <div
      className={`relative top-[-4480px] w-[1920px] h-[1080px] bg-white overflow-x-scroll ${className}`}
    >
      <img
        className="absolute top-[53px] left-0 w-[1920px] h-[1027px] aspect-[1.78] object-cover"
        alt="Element"
        src="/img/01-1.png"
      />

      <div className="absolute top-[186px] left-[35px] w-[61px] [font-family:'Narkiss_Block-Regular',Helvetica] font-normal text-[#1b1464] text-xl tracking-[0] leading-[normal] [direction:rtl]">
        אודות
      </div>

      <img
        className="absolute top-[381px] left-[695px] w-[529px] h-[399px]"
        alt="Group"
        src="/img/group-2.png"
      />

      <img
        className="absolute top-[877px] left-[1509px] w-[89px] h-[105px] aspect-[0.84] object-cover"
        alt="Images"
        src="/img/images.png"
      />

      <img
        className="absolute top-[877px] left-[1653px] w-[196px] h-28 aspect-[1.75] object-cover"
        alt="Tarbut sport"
        src="/img/tarbut-sport-transparent.png"
      />
    </div>
  );
};
