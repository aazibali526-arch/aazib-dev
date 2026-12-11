export type StackIconKey =
  | "shopify"
  | "cms"
  | "auth"
  | "cloud"
  | "maps"
  | "api"
  | "mobile"
  | "store"
  | "openai"
  | "groq"
  | "xgboost"
  | "pydantic"
  | "streamlit";

export type StackVisual =
  | {
      logo: string;
      hoverMode: "brand";
    }
  | {
      logo: string;
      whiteLogo: string;
      hoverMode: "white";
    }
  | {
      iconKey: StackIconKey;
    };

export interface StackItem {
  name: string;
  role: string;
  detail: string;
  visual: StackVisual;
}

export interface StackGroup {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  items: StackItem[];
}

export const stackVisuals = {
  "Next.js": {
    logo: "/images/tech/nextdotjs.svg",
    whiteLogo: "/images/tech/nextdotjs-white.svg",
    hoverMode: "white",
  },
  React: { logo: "/images/tech/react.svg", hoverMode: "brand" },
  "React Native": { logo: "/images/tech/react.svg", hoverMode: "brand" },
  TypeScript: { logo: "/images/tech/typescript.svg", hoverMode: "brand" },
  "Tailwind CSS": { logo: "/images/tech/tailwindcss.svg", hoverMode: "brand" },
  "Node.js": { logo: "/images/tech/nodedotjs.svg", hoverMode: "brand" },
  "Express.js": {
    logo: "/images/tech/express.svg",
    whiteLogo: "/images/tech/express-white.svg",
    hoverMode: "white",
  },
  PostgreSQL: { logo: "/images/tech/postgresql.svg", hoverMode: "brand" },
  MongoDB: { logo: "/images/tech/mongodb.svg", hoverMode: "brand" },
  Supabase: { logo: "/images/tech/supabase.svg", hoverMode: "brand" },
  MySQL: { logo: "/images/tech/mysql.svg", hoverMode: "brand" },
  Vercel: {
    logo: "/images/tech/vercel.svg",
    whiteLogo: "/images/tech/vercel-white.svg",
    hoverMode: "white",
  },
  Docker: { logo: "/images/tech/docker.svg", hoverMode: "brand" },
  Nginx: { logo: "/images/tech/nginx.svg", hoverMode: "brand" },
  "GitHub Actions": { logo: "/images/tech/githubactions.svg", hoverMode: "brand" },
  Expo: {
    logo: "/images/tech/expo.svg",
    whiteLogo: "/images/tech/expo-white.svg",
    hoverMode: "white",
  },
  Flutter: { logo: "/images/tech/flutter.svg", hoverMode: "brand" },
  Dart: { logo: "/images/tech/dart.svg", hoverMode: "brand" },
  FastAPI: { logo: "/images/tech/fastapi.svg", hoverMode: "brand" },
  Firebase: { logo: "/images/tech/firebase.svg", hoverMode: "brand" },
  Android: { logo: "/images/tech/android.svg", hoverMode: "brand" },
  LangChain: { logo: "/images/tech/langchain.svg", hoverMode: "brand" },
  LangGraph: { logo: "/images/tech/langgraph.svg", hoverMode: "brand" },
  "Hugging Face": { logo: "/images/tech/huggingface.svg", hoverMode: "brand" },
  Ollama: {
    logo: "/images/tech/ollama.svg",
    whiteLogo: "/images/tech/ollama-white.svg",
    hoverMode: "white",
  },
  PyTorch: { logo: "/images/tech/pytorch.svg", hoverMode: "brand" },
  TensorFlow: { logo: "/images/tech/tensorflow.svg", hoverMode: "brand" },
  "Scikit-learn": { logo: "/images/tech/scikitlearn.svg", hoverMode: "brand" },
  Python: { logo: "/images/tech/python.svg", hoverMode: "brand" },
  Pandas: {
    logo: "/images/tech/pandas.svg",
    whiteLogo: "/images/tech/pandas-white.svg",
    hoverMode: "white",
  },
  NumPy: {
    logo: "/images/tech/numpy.svg",
    whiteLogo: "/images/tech/numpy-white.svg",
    hoverMode: "white",
  },
  Redis: { logo: "/images/tech/redis.svg", hoverMode: "brand" },
  Linux: { logo: "/images/tech/linux.svg", hoverMode: "brand" },
  Shopify: { iconKey: "shopify" },
  "Headless CMS": { iconKey: "cms" },
  Clerk: { iconKey: "auth" },
  AWS: { iconKey: "cloud" },
  "Google Maps": { iconKey: "maps" },
  "REST APIs": { iconKey: "api" },
  "iOS & Android": { iconKey: "mobile" },
  "App Store & Play": { iconKey: "store" },
  OpenAI: { iconKey: "openai" },
  Groq: { iconKey: "groq" },
  XGBoost: { iconKey: "xgboost" },
  Pydantic: { iconKey: "pydantic" },
  Streamlit: { iconKey: "streamlit" },
} satisfies Record<string, StackVisual>;

export function stackItem(
  name: keyof typeof stackVisuals,
  role: string,
  detail: string,
): StackItem {
  return {
    name,
    role,
    detail,
    visual: stackVisuals[name],
  };
}
