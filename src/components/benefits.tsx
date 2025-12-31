const Benefits = () => {
  return (
    <div className="flex flex-col justify-start items-center gap-16">
      <div className="flex flex-col justify-center items-center  relative gap-2">
        <p className="text-5xl font-medium text-center text-black">
          Benefits of Partnering with Us
        </p>
        <p className="text-2xl text-center text-black">
          Borem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate
        </p>
      </div>
      <div className="flex justify-center items-center self-stretch relative gap-[122px] p-5 pb-10">
        <div className="flex flex-col justify-center items-center">
          <div className="w-[83px] h-[84.64px]">
            <img
              src="standard-shipping-1.png"
              className="w-[83px] h-[84.64px]  left-[53.82px] top-[-0.18px] object-none"
            />

          </div>
          <div className="flex flex-col justify-start items-center  left-0 top-[113px] gap-2">
            <p className="text-[21px] font-semibold text-center text-[#181515]">
              Flexible Work Hours
            </p>
            <p className="w-[150px] text-base text-center text-[#181515]">
              Choose when you want to work
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center">
          <div className="w-[89.23px] h-[83.77px]">
            <img
              src="standard-shipping-1-2.png"
              className="w-[89.23px] h-[83.77px]  left-[368.82px] top-[-0.18px] object-none"
            />

          </div>
          <div className="flex flex-col justify-center items-center  left-[319px] top-[113px] gap-2">
            <p className="text-[21.792648315429688px] font-semibold text-center text-[#181515]">
              Competitive Earnings
            </p>
            <p className="w-[149px] text-base text-center text-[#181515]">
              Earn tips, bonuses, and payouts.
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center ">
          <div className="w-[75px] h-[81px]">
            <img
              src="standard-shipping-1-3.png"
              className="w-[75px] h-[81px]  left-[702.82px] top-[0.82px] object-none"
            />
            
          </div>
          <div className="flex flex-col justify-start items-center  left-[650px] top-[113px] gap-2">
            <p className="text-[21.792648315429688px] font-semibold text-center text-[#181515]">
              Real-Time Support
            </p>
            <p className="w-44 text-base text-center text-[#181515]">
              Get assistance whenever you need it.
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center">
          <div className="w-[77px] h-[79.44px]">
            <img
              src="standard-shipping-1-4.png"
              className="w-[77px] h-[79.44px]  left-[1001.82px] top-[1.82px] object-none"
            />
       
          </div>
          <div className="flex flex-col justify-center items-center  left-[957px] top-[113px] gap-2">
            <p className="text-[21.792648315429688px] font-semibold text-center text-[#181515]">
              Route Optimization
            </p>
            <p className="w-[188px] text-base text-center text-[#181515]">
              Save time with optimized delivery routes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
