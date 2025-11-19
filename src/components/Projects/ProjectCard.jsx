const ProjectCard = (props) => {
  return (
    <>
      <div className="relative group lg:w-1/2 w-full h-full transition-all rounded-none hover:rounded-[70px] overflow-hidden">
        <img
          className="h-full w-full object-cover"
          src={props.image.image1}
          alt=""
        />
        <div className="opacity-0 absolute transition-all group-hover:opacity-100 top-0 left-0 h-full w-full flex justify-center items-center bg-black/10">
          <h2 className="uppercase text-6xl pt-4 px-8 font-[font] border-4 rounded-full text-white border-white ">
            view projects
          </h2>
        </div>
      </div>
      <div className="relative group lg:w-1/2 w-full h-full transition-all rounded-none hover:rounded-[70px] overflow-hidden">
        <img
          className="h-full w-full object-cover"
          src={props.image.image2}
          alt=""
        />
        <div className="opacity-0 absolute transition-all group-hover:opacity-100 top-0 left-0 h-full w-full flex justify-center items-center bg-black/10">
          <h2 className="uppercase text-6xl pt-4 px-8 font-[font] border-4 rounded-full text-white border-white ">
            view projects
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
