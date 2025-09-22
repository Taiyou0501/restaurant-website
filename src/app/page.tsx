import Home from "./components/Home";
import About from "./components/About";
import Menu from "./components/Menu";
import Reservation from "./components/Reservation";
import Contact from "./components/Contact";
import Testimonials from "./components/Testimonials";

export default function Page() {
  return (
    <main>
      <Home/>
      <About/>
      <Menu/>
      <Reservation/>
      <Testimonials/>
      <Contact/>
    </main>
  );
}
