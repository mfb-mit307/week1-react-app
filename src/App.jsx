import TechCard from "./components/TechCard";
import Footer from "./components/Footer";

const technologies = [
  {
    id: "react",
    name: "React",
    category: "UI library",
    description: "Builds user interfaces from reusable components.",
  },
  {
    id: "vite",
    name: "Vite",
    category: "Build tool",
    description: "Runs a fast dev server and bundles the app for production.",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Hosting",
    description: "Builds the app from GitHub and serves it from a global CDN.",
  },
  {
    id: "http3",
    name: "HTTP/3",
    category: "Web protocol",
    description:
      "Uses QUIC so that a lost packet in one request does not stall other requests on the same connection.",
  },
];

export default function App() {
  return (
    <main className="container">
      <h1>Web technologies I am learning</h1>

      {technologies.map(({ id, name, category, description }) => (
        <TechCard
          key={id}
          name={name}
          category={category}
          description={description}
        />
      ))}

      <Footer name="Marvin Bobis" />
    </main>
  );
}