import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  zemoso,
  suven,
  movix,
  ecommerce,
  sharkie,
  shopito,
  art,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Competitive Programmer",
    icon: web,
  },
  {
    title: "Java Full Stack Developer",
    icon: mobile,
  },
  {
    title: "Problem Solving",
    icon: backend,
  },
  {
    title: "Team Collaboration",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [

  {
    title: "Software Developer",
    company_name: "Tata Consultancy Services (TCS)",
    icon:suven,
    iconBg: "#000000",
    date: "Feb 2024 - Present",
    points: [
      "Achieve a 30% increase in mobile traffic and a 20% decrease in bounce rates after implementing responsive design principles",
      "Assisted in the development of SBI Card website that garnered over 100,000 users within the first month.",
      "Collaborated with UX/UI designers to create a user friendly interfaces, improving overall customer satisfaction",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },

  {
    title: "Full Stack Developer Intern",
    company_name: "Zemoso Technologies",
    icon: zemoso,
    iconBg: "#383E56",
    date: "March 2023 - May 2023",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      
    ],
  },
  // {
  //   title: "Java Coding Internship",
  //   company_name: "Suven Consultants and Technology Pvt Ltd.",
  //   icon:suven,
  //   iconBg: "#E6DEDD",
  //   date: "Apr 2022 - May 2022",
  //   points: [
  //     "Enhanced productivity by 80% by applying relevant technical skills to deliver program changes and unit test scripts .",
  //     "Developed application using Java SE/EE platform. ",
  //     "Works on two project and find bugs in code",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Anish proved me wrong.",
    name: "Sriti jha",
    designation: "Senior Manager",
    company: "Tata Consultancy Services",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Anish does.",
    name: "Abhay Bansal",
    designation: "Programmer Analyst",
    company: "Suven Consultants & Technology",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Anish optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Abhigyan Pandey",
    designation: "Senior SDE",
    company: "Zemoso Technology",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Movies Website",
    description:
      "Developed the Movies Website that is one of the best way to reduce pressure in stressful modern society life. Deployed this project on vercel app. ",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "REST API",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: movix,
    source_code_link: "https://movix-eta.vercel.app/",
  },
  {
    name: "E-Commerce Website",
    description:
      "Developed an E-Commerce website that allows people to buy and sell physical goods and digital products over the internet. Deployed this project on vercel app.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "API",
        color: "green-text-gradient",
      },
      {
        name: "Sanity",
        color: "pink-text-gradient",
      },
    ],
    image: ecommerce,
    source_code_link: "https://phanox.vercel.app/",
  },
  {
    name: "Shark Game",
    description:
      "Developed an Jumpy Shark game that only motive to avoid the enemies and collect coins.The hungry shark is waiting to catch the little fish. Play it & enjoy it",
    tags: [
      {
        name: "Html",
        color: "blue-text-gradient",
      },
      {
        name: "Tailwind Css",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: sharkie,
    source_code_link: "https://sharkie-game.vercel.app/",
  },

  {
    name: "Shopito",
    description:
      "Developed an Shopito website is one that allows user to buy and sell physical goods, services, and digital products over the internet",
    tags: [
      {
        name: "MERN",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind Css",
        color: "pink-text-gradient",
      },
    ],
    image: shopito,
    source_code_link: "https://shopito-app.vercel.app/",
  },

  {
    name: "Figma Clone",
    description:
      "Designed Figma app where multiple users can collaborate in real time. We will add the following features to the app: Draw shapes such as circles or rectangles.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "Tailwind Css",
        color: "green-text-gradient",
      },
      {
        name: "TypeScript",
        color: "pink-text-gradient",
      },
    ],
    image: art,
    source_code_link: "https://figma-ts.vercel.app/",
  },

  {
    name: "Shark Game",
    description:
      "Developed an Jumpy Shark game that only motive to avoid the enemies and collect coins.",
    tags: [
      {
        name: "Html",
        color: "blue-text-gradient",
      },
      {
        name: "Tailwind Css",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: sharkie,
    source_code_link: "https://virtualassistant-sgbe.onrender.com/",
  },



  


  
];

export { services, technologies, experiences, testimonials, projects };