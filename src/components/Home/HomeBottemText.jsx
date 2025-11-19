import { Link } from "react-router-dom";

const HomeBottemText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-5 ">
      <p className="absolute lg:w-[20vw] lg:right-10 right-0  lg:bottom-42 bottom-20 font-[font] w-64 lg:text-lg text-xs lg:leading-relaxed leading-tight"> &nbsp; &nbsp; &nbsp;  K72 is an agency that builds brands from every angle. Today, tomorrow and years from now. We think the best sparks fly when comfort zones get left behind and friction infuses our strategies, brands and communications with real feeling. We&apos;re transparent, honest and say what we mean, and when we believe in something, we&apos;re all in.</p>
      <div className="lg:border-3 border-2  hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-35 flex items-center lg:px-14  px-3 pt-2 border-white rounded-full uppercase">
        <Link className="text-[6vw] lg:mt-6" to="/projects">
          PROJECTS
        </Link>
      </div>
      <div className=" lg:border-3 border-2  hover:border-[#D3FD50] hover:text-[#D3FD50]  lg:h-35 flex items-center lg:px-14  px-3 pt-2 border-white rounded-full uppercase">
        <Link className="text-[6vw] lg:mt-6" to="/agence">
          AGENCY
        </Link>
      </div>
    </div>
  );
};

export default HomeBottemText;
