import { Zap } from 'lucide-react';
function Hero() {
return (
  <>
  <div className=" bg-blue-50 h-125">
  <div className="flex justify-center items-center h-full">
    <div className="flex flex-col w-225 text-center gap-y-5">
   <button className="flex bg-white rounded-full px-5 py-2 w-fit mx-auto gap-x-2 gap-y-2 text-[#054a34] font-bold text-sm">
       <Zap />
    CREATE FOR FAST</button>
    <div className=" text-7xl text-[#114837] font-bold">One tool to manage your contracts and team</div>
    <div>Clause helps legal teams work faster, smarter and more efficiently, delivering the visibility
and data-driven insights to mitigate risk and ensure compliance.</div>
  <div className="flex items-baseline gap-x-4 mx-auto">
    <div className="flex bg-[#00483A] px-3 py-3 rounded-xl text-[#ffffff]">Start for Free</div>
    <div className="flex bg-[#ffffff] px-3 py-3 rounded-xl text-[#00483A]">Get Demo</div>
    </div>
  </div>
  </div>
  </div>
  </>
);
}
export default Hero;