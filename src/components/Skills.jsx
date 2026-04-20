import React from "react";
import {
  IoLogoHtml5,
  IoLogoCss3,
  IoLogoGithub,
} from "react-icons/io";
import {
  SiJavascript,
  SiBootstrap,
  SiSpringboot,
  SiReact,
  SiMysql,
} from "react-icons/si";
import { FaJava, FaCopyright, FaDatabase } from "react-icons/fa";

// ✅ ProgressBar Component
const ProgressBar = ({ logo, name, value }) => {
  return (
    <div name="Skills">
      <div className="flex justify-between mb-1">
        <span className="flex items-center gap-2 font-semibold flex-wrap">
          {logo} {name}
        </span>
        <span>{value}%</span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className="bg-blue-500 h-2.5 rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
};

// ✅ Main Component
const Skills = () => {
  const skillObj = [
    { id: 1, name: "Java", percentage: "90", icon: <FaJava /> },
    { id: 2, name: "React Js", percentage: "85", icon: <SiReact /> },
    { id: 3, name: "DSA", percentage: "75", icon: <FaDatabase /> },
    { id: 4, name: "C", percentage: "85", icon: <FaCopyright /> },
    { id: 5, name: "Spring Boot", percentage: "50", icon: <SiSpringboot /> },
    { id: 6, name: "MySql", percentage: "90", icon: <SiMysql /> },
    { id: 7, name: "Javascript", percentage: "80", icon: <SiJavascript /> },
    { id: 8, name: "HTML", percentage: "90", icon: <IoLogoHtml5 /> },
    { id: 9, name: "CSS", percentage: "85", icon: <IoLogoCss3 /> },
    { id: 10, name: "Bootstrap", percentage: "85", icon: <SiBootstrap /> },
    { id: 11, name: "Git/Github", percentage: "95", icon: <IoLogoGithub /> },
  ];

  return (
    <div id="skills" className="container mx-auto mt-16 px-4">
      
      {/* Heading */}
      <div className="mb-6">
        <h3 className="text-3xl font-bold text-gray-700">My Skills</h3>
        <div className="w-32 h-[2px] bg-gray-400 mt-1"></div>
      </div>

      {/* Only Progress Bars */}
      <div className="flex flex-col gap-5 max-w-2xl">
        {skillObj.map((item) => (
          <ProgressBar
            key={item.id}
            logo={item.icon}
            name={item.name}
            value={item.percentage}
          />
        ))}
      </div>

    </div>
  );
};

export default Skills;