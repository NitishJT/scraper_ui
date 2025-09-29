import AppBar from "./components/Menu";
import Layer from "./components/Layer";
import Features from "./components/Features";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <AppBar></AppBar>
      <Layer></Layer>
      <Features></Features>
      <Footer></Footer>
    </div>
  );
}
