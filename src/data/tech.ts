export type TechHoverMode = "brand" | "white";

export type TechItem =
  | {
      name: string;
      logo: string;
      hoverMode: "brand";
    }
  | {
      name: string;
      logo: string;
      whiteLogo: string;
      hoverMode: "white";
    }
  | {
      name: string;
      type: "wordmark";
    };

export interface TechCategory {
  name: string;
  items: TechItem[];
}

export interface TechSection {
  label: string;
  categories: TechCategory[];
}

export const techSection: TechSection = {
  label: "Technologies",
  categories: [
    {
      name: "Programming Languages",
      items: [
        { name: "JavaScript", logo: "/images/tech/javascript.svg", hoverMode: "brand" },
        { name: "TypeScript", logo: "/images/tech/typescript.svg", hoverMode: "brand" },
        { name: "Python", logo: "/images/tech/python.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "Frontend Development",
      items: [
        { name: "HTML", logo: "/images/tech/html5.svg", hoverMode: "brand" },
        { name: "CSS", logo: "/images/tech/css3.svg", hoverMode: "brand" },
        { name: "React", logo: "/images/tech/react.svg", hoverMode: "brand" },
        {
          name: "Next.js",
          logo: "/images/tech/nextdotjs.svg",
          whiteLogo: "/images/tech/nextdotjs-white.svg",
          hoverMode: "white",
        },
        { name: "Tailwind CSS", logo: "/images/tech/tailwindcss.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "Backend Development",
      items: [
        { name: "Node.js", logo: "/images/tech/nodedotjs.svg", hoverMode: "brand" },
        {
          name: "Express.js",
          logo: "/images/tech/express.svg",
          whiteLogo: "/images/tech/express-white.svg",
          hoverMode: "white",
        },
        { name: "FastAPI", logo: "/images/tech/fastapi.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "Mobile Development",
      items: [
        { name: "Flutter", logo: "/images/tech/flutter.svg", hoverMode: "brand" },
        { name: "React Native", type: "wordmark" },
        {
          name: "Expo",
          logo: "/images/tech/expo.svg",
          whiteLogo: "/images/tech/expo-white.svg",
          hoverMode: "white",
        },
      ],
    },
    {
      name: "AI & Machine Learning",
      items: [
        {
          name: "Pandas",
          logo: "/images/tech/pandas.svg",
          whiteLogo: "/images/tech/pandas-white.svg",
          hoverMode: "white",
        },
        { name: "Scikit-learn", logo: "/images/tech/scikitlearn.svg", hoverMode: "brand" },
        { name: "TensorFlow", logo: "/images/tech/tensorflow.svg", hoverMode: "brand" },
        { name: "PyTorch", logo: "/images/tech/pytorch.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "LLM & AI Engineering",
      items: [
        { name: "LangChain", logo: "/images/tech/langchain.svg", hoverMode: "brand" },
        { name: "LangGraph", logo: "/images/tech/langgraph.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "Databases",
      items: [
        { name: "PostgreSQL", logo: "/images/tech/postgresql.svg", hoverMode: "brand" },
        { name: "MongoDB", logo: "/images/tech/mongodb.svg", hoverMode: "brand" },
        { name: "Firebase", logo: "/images/tech/firebase.svg", hoverMode: "brand" },
      ],
    },
    {
      name: "DevOps & Deployment",
      items: [
        { name: "Linux", logo: "/images/tech/linux.svg", hoverMode: "brand" },
        { name: "Docker", logo: "/images/tech/docker.svg", hoverMode: "brand" },
        { name: "Nginx", logo: "/images/tech/nginx.svg", hoverMode: "brand" },
        { name: "Git", logo: "/images/tech/git.svg", hoverMode: "brand" },
        {
          name: "GitHub",
          logo: "/images/tech/github.svg",
          whiteLogo: "/images/tech/github-white.svg",
          hoverMode: "white",
        },
      ],
    },
  ],
};
