import Korsel from "../components/Carousel.jsx";
import Profil from "../components/Profil.jsx";
import Manage from "../components/ManagementTeam.jsx";
import Servis from "../components/Service.jsx";
import Training from "../components/Training.jsx";
import Gallery from "../components/Gallery.jsx";

export default function Home() {
  return (
    <>
      <Korsel />,
      <Profil />,
      <Manage />,
      <Servis />,
      <Training />,
      <Gallery />
    </>
  );
}
