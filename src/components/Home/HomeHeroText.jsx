import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font2] pt-5 text-center">
      <div className="text-[9.5vw] flex items-center justify-center  uppercase leading-[8vw]">
        The spark for
      </div>

      <div className="text-[9.5vw] flex items-start justify-center  uppercase leading-[10vw]">
        all
        <div className="h-[7vw] w-[16vw] overflow-hidden" style={{borderRadius:"50%"}}>
          <Video />
        </div>
        things
      </div>

      <div className="text-[9.5vw] flex items-center justify-center  uppercase leading-[8vw]">
        creative
      </div>
    </div>
  );
};

export default HomeHeroText;
