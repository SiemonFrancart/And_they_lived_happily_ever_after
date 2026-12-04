import SprookjesCard from "../components/SprookjesCard";
import DATA from "../api/data.json";

export default function Home() {
  return DATA.map((sprookje) => (
    <SprookjesCard
      key={sprookje.id}
      title={sprookje.title}
      creatorName={sprookje.creatorName}
      image={sprookje.image}
    />
  ));
}
