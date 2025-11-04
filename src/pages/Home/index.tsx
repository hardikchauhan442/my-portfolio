import { motion } from "framer-motion";
import { Cloud, renderSimpleIcon } from 'react-icon-cloud';

import { FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaNodeJs, FaGithub } from "react-icons/fa";
import { SiVite, SiMongodb, SiExpress, SiTailwindcss } from "react-icons/si";

import { siPython, siReact, siJavascript, siMongodb, siExpress, siVite, siGit, siGithub, siVercel, siMui, siHtml5, siCss, siTailwindcss, siSelenium, siCanva, siHeroku, siGooglegemini, siOpenai, siHuggingface, siNodedotjs, siSupabase, siBootstrap, siFigma, siNextdotjs } from 'simple-icons';

const cloudIcons = [siPython, siReact, siJavascript, siMongodb, siExpress, siVite, siGit, siGithub, siVercel, siMui, siHtml5, siCss, siTailwindcss, siSelenium, siCanva, siHeroku, siGooglegemini, siOpenai, siHuggingface, siNodedotjs, siSupabase, siBootstrap, siFigma, siNextdotjs];
export default function Home() {
  
    const icons = [...cloudIcons].map((icon) => {
        return renderSimpleIcon({
            minContrastRatio: 21,
            fallbackHex: '#000',
            icon,
            size: 72,
            aProps: {
                onClick: (e) => e.preventDefault()
            }
        })
    });

  const techStack = [
    { icon: <FaHtml5 className="text-orange-500" />, name: "HTML5" },
    { icon: <FaCss3Alt className="text-blue-500" />, name: "CSS3" },
    { icon: <FaJsSquare className="text-yellow-400" />, name: "JavaScript" },
    { icon: <FaReact className="text-cyan-400" />, name: "React" },
    { icon: <SiVite className="text-purple-500" />, name: "Vite" },
    { icon: <SiTailwindcss className="text-sky-400" />, name: "Tailwind CSS" },
    { icon: <FaNodeJs className="text-green-500" />, name: "Node.js" },
    { icon: <SiExpress className="text-gray-300" />, name: "Express" },
    { icon: <SiMongodb className="text-green-400" />, name: "MongoDB" },
    { icon: <FaGithub className="text-white" />, name: "GitHub" },
  ];

  return (
    <>
    <div>
       <Cloud options={{
            // activeAudio: false,
            outlineMethod: 'none',
            pinchZoom: false,
            wheelZoom: false,
            initial: [0.1, 0.1],
            minSpeed: 0.01,
            clickToFront: 500,
            reverse: true,
        }}
            containerProps={{
                className: 'icon-cloud'
            }}
        >
            {icons}
        </Cloud>
    </div>
    
    <div className="flex flex-col w-full items-center justify-center min-h-screen text-center px-6 bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Heading Section */}
      
      <motion.h1
        className="text-5xl sm:text-6xl font-bold mb-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm <span className="text-cyan-400">Hardik Chauhan</span>
      </motion.h1>

      <motion.p
        className="text-lg sm:text-xl max-w-xl mb-10 text-gray-300"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        I’m a Front-End Developer passionate about building responsive, elegant web experiences using modern technologies.
      </motion.p>

      {/* Animated Tech Stack */}
      <motion.div
        className="flex flex-wrap justify-center gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
      >
        {techStack.map((tech, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.2, rotate: 5 }}
            className="flex flex-col items-center space-y-2"
          >
            <div className="text-4xl">{tech.icon}</div>
            <p className="text-sm text-gray-400">{tech.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
    </>
  );
}
