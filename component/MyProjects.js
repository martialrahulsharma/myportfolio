import React, { forwardRef } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import FadeUpOnScroll from "./hooks/FadeUpOnScroll";
import ProjectsCard from "./ProjectsCard";

const MyProjects = forwardRef((props, ref) => {
  const projectsData = {
    project1: {
      url: "https://cves.in",
      img: "/project/cves.png", // TODO: add a screenshot at public/project/cves.png
      projectName: "School Management System",
      projectDescription: `A complete school management system for 15 teachers and classes from PG to 8th. It has admin and teacher logins, admin-controlled attendance, and a full fee management module with fee structure, dues, receipts, concessions, and audit logs. I also migrated the data of 500 students.`,
      projectIcons: [
        "/icons/React.svg",
        "/icons/TailwindCss.svg",
        "/icons/Firebase.svg",
        // "/icons/TypeScript.svg", // add after placing the icon in public/icons
      ],
    },
    project2: {
      url: "", // client project, no public link
      img: "/project/logistics.png", // TODO: add a screenshot at public/project/logistics.png (hide client name)
      projectName: "Logistics and Supply Chain Management Platform",
      projectDescription: `An end-to-end logistics and export management platform with 7 modules, used by multiple clients. It includes role-based access control, admin and staff logins, an audit log system, and transport and inventory modules, with optimized Firestore queries and a hardened backend using middleware, Redis caching, and rate limiting.`,
      projectIcons: [
        "/icons/React.svg",
        "/icons/TailwindCss.svg",
        "/icons/Node.js.svg",
        "/icons/Express.svg",
        "/icons/Firebase.svg",
        // "/icons/TypeScript.svg",
        // "/icons/Redis.svg",
      ],
    },
    project3: {
      url: "", // client project, no public link
      img: "/project/travel-admin.png", // TODO: add a screenshot at public/project/travel-admin.png (hide client name)
      projectName: "Travel and Hospitality Admin Dashboard",
      projectDescription: `An admin panel for a travel and hospitality platform. I built a reusable, strictly typed form component library, complex multi-tab forms, availability calendars, and an image upload pipeline with concurrency control and retry logic.`,
      projectIcons: [
        "/icons/React.svg",
        "/icons/TailwindCss.svg",
        // "/icons/TypeScript.svg",
      ],
    },
    project4: {
      url: "https://myvartaapp.web.app",
      img: "/project/vartaApp.png",
      projectName: "Real Time Chat Application",
      projectDescription: `My Varta App is a real-time chat application designed for seamless and instant communication between users. Built with modern web technologies and a focus on simplicity and responsiveness.`,
      projectIcons: [
        "/icons/React.svg",
        "/icons/TailwindCss.svg",
        "/icons/Node.js.svg",
        "/icons/Express.svg",
        "/icons/Socket.io.svg",
        "/icons/MongoDB.svg",
        "/icons/Firebase.svg",
      ],
    },
    project5: {
      url: "https://martialrahulsharma.github.io/mytodolist/",
      img: "/project/todoApp.png",
      projectName: "My First Todo App",
      projectDescription: `A simple and responsive ToDo app built with React Vite and tailwind CSS. It allows users to add, delete, and manage daily tasks efficiently with a clean user interface.`,
      projectIcons: [
        "/icons/React.svg",
        "/icons/TailwindCss.svg",
        "/icons/VSCode.svg",
        "/icons/Github.svg",
        "/icons/Vite.js.svg",
      ],
    },
    project6: {
      url: "https://martialrahulsharma.github.io/Tiles-App/",
      img: "/project/tilesApp.png",
      projectName: "Tiles Measurement App",
      projectDescription: `It is a tiles measurement app. Basically when give length, width and height of wall and fulfill other areas then it gives finall result. You can try and check it`,
      projectIcons: [
        "/icons/React.svg",
        "/icons/TailwindCss.svg",
        "/icons/VSCode.svg",
        "/icons/Github.svg",
        "/icons/Vite.js.svg",
      ],
    },
  };

  return (
    <div ref={ref} className="mt-10">
      <FadeUpOnScroll>
        <div className="flex items-center gap-4 px-4">
          {/* Left Arrow */}
          <span className="text-[1.5em] text-fuchsia-700">
            <IoIosArrowBack />
          </span>

          {/* Title and Right Arrow */}
          <div className="flex items-center gap-2">
            <p className="text-[1.6em] font-extrabold">My Projects</p>
            <span className="text-[1.5em] text-fuchsia-700">
              <IoIosArrowForward />
            </span>
          </div>

          {/* Decorative Line */}
          <div className="flex-1 h-px bg-fuchsia-700" />
        </div>
      </FadeUpOnScroll>
      <div className="flex flex-col mt-10">
        <div className="flex flex-wrap box-border">
          {Object.entries(projectsData).map(([key, project]) => (
            <div
              key={key}
              className="flex flex-col md:flex-wrap lg:w-[32%] m-2 rounded-2xl overflow-hidden border"
            >
              <ProjectsCard
                projectUrl={project.url}
                projectImage={project.img}
                projectName={project.projectName}
                projectDescription={project.projectDescription}
                projectIcons={project.projectIcons}
              />
            </div>
          ))}
        </div>
        <div>
          <FadeUpOnScroll>
            <div className="flex justify-end">
              <span className="text-[1.5em] text-fuchsia-700 flex items-center">
                <IoIosArrowBack />
              </span>

              {/* Title and Right Arrow */}
              <div className="flex items-center">
                <span className="text-5xl text-fuchsia-700 font-extrabold">
                  /
                </span>
                <p className="text-[1.6em] font-extrabold">My Projects</p>
                <span className="text-[1.5em] text-fuchsia-700">
                  <IoIosArrowForward />
                </span>
              </div>
            </div>
          </FadeUpOnScroll>
        </div>
      </div>
    </div>
  );
});

export default MyProjects;