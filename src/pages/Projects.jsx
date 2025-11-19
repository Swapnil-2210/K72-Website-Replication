import { useGSAP } from "@gsap/react";
import ProjectCard from "../components/Projects/ProjectCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Projects = () => {
  const projectsArr = [
    {
      image1:
        "https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757",
      image2:
        "https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail.jpg?w=1280&h=960&s=650a04dfc31ad85bfc64c0ddccc83f1e",
    },
    {
      image1:
        "https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960.jpg?w=1280&h=960&s=b5151821a8c0d9603263d7ec827bee9b",
      image2:
        "https://k72.ca/images/caseStudies/OKA/OKA_thumbnail.jpg?w=1280&h=960&s=c12c27c9db3c521e4c82a246a8d5c022",
    },
    {
      image1:
        "https://k72.ca/images/caseStudies/BEST/BEST_site_Thumbnail.jpg?w=1280&h=960&s=2b73eecfda8d95a72efa768383b50860",
      image2:
        "https://k72.ca/images/caseStudies/CRISIS24/crisis24_behance_1920X1200_cartes.jpg?w=1280&h=960&s=bb42c9de87442e1bffc542c332e07124",
    },
    {
      image1:
        "https://k72.ca/images/caseStudies/A_table/thumbnailimage_atable2.jpg?w=1280&h=960&s=b1cfc8abd6135cf78017737130e49e47",
      image2:
        "https://k72.ca/images/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail.jpg?w=1280&h=960&s=5c944bb014f8643227ad7bb117fccc14",
    },
  ];

  gsap.registerPlugin(ScrollTrigger);
  useGSAP(function () {
    gsap.from(".hero", {
      height: '100px',
      stagger:{
        amount:0.5
      },
      scrollTrigger: {
        trigger:'.lol',
        start:'top 100%',
        end: 'top -150%',
        scrub: true

      },
    });
  });
  return (
    <div className="lg:p-4 p-2 mb-[100vh] bg-blue-200">
      <div className=" pt-[44vh]">
        <h2 className="font-[font2] lg:text-[10vw] text-7xl uppercase">Projects</h2>
      </div>

      <div className="lg:-mt-10 lol">
        {projectsArr.map((elem, idox) => (
          <div key={idox} className="hero w-full lg:h-[550px] h-400 mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2">
            <ProjectCard image={elem} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
