import Aboutpage from "@/components/Aboutpage";
import CompaniesPage from "@/components/CompaniesPage";
import ConnectPage from "@/components/connectPage";
import Homepage from "@/components/Homepage";
import Navbar from "@/components/Navbar";
import Offerspage from "@/components/offerspage";
import Projectspage from "@/components/Projectspage";
import Servicepage from "@/components/servicepage";
import TechStackPage from "@/components/TechStackPage";

export default function Home() {
  return (
    <main className="pr-10 pl-10 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-800 text-white">
      
      <header className="fixed top-0 left-0 right-0 z-50 ">
        <div className="max-w-7xl mx-auto px-10">
          <Navbar />
        </div>
      </header>

      <div className="md:px-10 md:pt-24">
        <Homepage />
        <Aboutpage />
        <Servicepage/>
        <Offerspage/>
        <Projectspage/>
        <TechStackPage/>
        {/* <CompaniesPage/> */}
        <ConnectPage/>

      </div>

    </main>
  );
}