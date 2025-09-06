import {
  FaCode,
  FaJava,
  FaPython,
  FaPhp,
  FaServer,
  FaCloudDownloadAlt,
} from "react-icons/fa";



export const course = [
  {
    id: "dsa",
    title: "Advance Data Structure",
    icon: <FaCode color="#facc15" />,
  },
  {
    id: "java",
    title: "Full Stack Java",
    icon: <FaJava color="#f97316" />,
  },
  {
    id: "python",
    title: "Python Full Stack",
    icon: <FaPython color="#38bdf8" />,
  },
  {
    id: "mern",
    title: "MERN Full Stack",
    icon: <FaServer color="#22c55e" />,
  },
  {
    id: "php",
    title: "PHP Full Stack",
    icon: <FaPhp color="#a855f7" />,
  },
  {
    id: "fetch-client",
    title: "Fetch Data (client)",
    icon: <FaCloudDownloadAlt color="#eab308" />,
  },
  {
    id: "fetch-server",
    title: "Fetch Data (server)",
    icon: <FaCloudDownloadAlt color="#ec4899" />,
  },
];

export const courseDetails = [
  {
    id: "java",
    title: "Java Full Stack",
    duration: "6 Months",
    level: "Advanced",
    projects: [
      { id: 101, title: "E-commerce Website" },
      { id: 102, title: "Social Media App" },
      { id: 103, title: "Blog Platform" },
      { id: 104, title: "Portfolio Website" },
    ],
  },
  {
    id: "dsa",
    title: "Data Structure & Algorithm",
    duration: "4 Months",
    level: "Intermediate",
    projects: [
      { id: 201, title: "Sorting Visualizer" },
      { id: 202, title: "Pathfinding Visualizer" },
      { id: 203, title: "Data Structure Library" },
      { id: 204, title: "Algorithm Visualizer" },
    ],
  },
  {
    id: "python",
    title: "Python Full Stack",
    duration: "5 Months",
    level: "Beginner to Advanced",
    projects: [
      { id: 301, title: "Task Manager" },
      { id: 302, title: "Chat Application" },
      { id: 303, title: "Weather App" },
      { id: 304, title: "Expense Tracker" },
    ],
  },
  {
    id: "mern",
    title: "MERN Full Stack",
    duration: "6 Months",
    level: "Advanced",
    projects: [
      { id: 401, title: "Project Management Tool" },
      { id: 402, title: "Online Learning Platform" },
      { id: 403, title: "Real-time Chat App" },
      { id: 404, title: "Job Board" },
    ],
  },
  {
    id: "php",
    title: "PHP Full Stack",
    duration: "5 Months",
    level: "Intermediate to Advanced",
    projects: [
      { id: 501, title: "Content Management System" },
      { id: 502, title: "E-commerce Platform" },
      { id: 503, title: "Forum Application" },
      { id: 504, title: "Booking System" },
    ],
  },
  {
    id: "fetch-client",
    title: "Fetch Data (Client-Side)",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    projects: [
      { id: 601, title: "News Aggregator" },
      { id: 602, title: "Movie Database" },
      { id: 603, title: "Recipe Finder" },
      { id: 604, title: "Crypto Tracker" },
    ],
  },
  {
    id: "fetch-server",
    title: "Fetch Data (Server-Side)",
    duration: "3 Months",
    level: "Intermediate",
    projects: [
      { id: 701, title: "Blog Platform" },
      { id: 702, title: "E-commerce Backend" },
      { id: 703, title: "Social Media API" },
      { id: 704, title: "Task Management API" },
    ],
  },
];
