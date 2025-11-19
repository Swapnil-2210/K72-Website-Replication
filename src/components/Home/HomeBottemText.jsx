import { Link } from "react-router-dom";

const HomeBottemText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-5 ">
      <div className=" border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] h-35 flex items-center px-14 border-white rounded-full uppercase">
        <Link className="text-[6vw] mt-6" to="/projects">
          PROJECTS
        </Link>
      </div>
      <div className=" border-3 hover:border-[#D3FD50] hover:text-[#D3FD50]  h-35 flex items-center px-14 border-white rounded-full uppercase">
        <Link className="text-[6vw] mt-6" to="/agence">
          AGENCY
        </Link>
      </div>
    </div>
  );
};

export default HomeBottemText;
