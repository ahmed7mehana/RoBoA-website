// react
import { Fragment, useState } from "react";

// assets
import projectsPageImg from "../assets/projects-page.svg";

// components
import { Button, Card, Reveal } from "../components";

// data
import { projects } from "../data";

// framer-motion
import { motion } from "framer-motion";

// utils
import { fadeIn } from "../utils/variants";
import { transition } from "../utils/transition";

type Category = "app" | "web";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("app");

  const filteredProjects = () => {
    if (activeCategory === "app") {
      return projects.filter((item) => item.category === "app");
    } else {
      return projects.filter((item) => item.category === "web");
    }
  };






  

  return (
    <div
      id="projects"
      className="min-h-screen relative"
      style={{
        background: `url(${projectsPageImg})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="max-w-screen-2xl w-full py-16 px-12 mx-auto">
        <div className="flex-1 flex flex-col gap-4">
          <Reveal>
            <h2
              className="text-center xl:text-start text-4xl sm:text-5xl lg:text-[64px] 
              font-bold text-textPrimary"
            >
              My recent <span className="text-secondary"> projects</span>
            </h2>
          </Reveal>

          <motion.div
            variants={fadeIn("up")}
            transition={transition()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="flex items-center gap-4 justify-center xl:justify-start flex-col sm:flex-row"
          >
            <Button
              secondary={activeCategory === "app" ? true : false}
              onClick={() => setActiveCategory("app")}
            >
             Applications
            </Button>
            <Button
              secondary={activeCategory === "web" ? true : false}
              onClick={() => setActiveCategory("web")}
            >
              Websites
            </Button>
          </motion.div>

          <motion.div
            variants={fadeIn("up")}
            transition={transition()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="flex gap-12 mt-12 flex-wrap justify-center  "
          >
            {filteredProjects().map((item) => (
              <Fragment key={item.id}>
                <a href="https://expo.dev/artifacts/eas/utcPtPGMLGZbZYShPyTBsE.apk">
                  <Card imgSrc={item.img} title={item.title} V={item.V} />
                </a>
                <a href="https://expo.dev/accounts/ahmed_mehana/projects/forge-app/builds/1dac2a8d-4871-4423-b0a8-0d895c5a7915">
                  <Card imgSrc={item.img} title={item.title} V={item.V} />
                </a>
              </Fragment>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
