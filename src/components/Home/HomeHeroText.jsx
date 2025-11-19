import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font2] mt-72 lg:mt-0 pt-5 text-center">
      <div className="lg:text-[9.5vw] text-[12vw] flex items-center justify-center  uppercase lg:leading-[8vw] leading-[10vw]">
        The spark for
      </div>

      <div className="lg:text-[9.5vw] text-[12vw] flex items-start justify-center  uppercase  lg:leading-[8vw] leading-[10vw]">
        all
        <div className="h-[7vw] w-[16vw] overflow-hidden rounded-10xl" >
          <Video />
        </div>
        things
      </div>

      <div className="lg:text-[9.5vw] text-[12vw] flex items-center justify-center  uppercase lg:leading-[8vw] leading-[10vw]">
        creative
      </div>
    </div>
  );
};

export default HomeHeroText;
