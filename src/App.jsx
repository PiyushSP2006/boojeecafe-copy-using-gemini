import Footer from "./Footer";
import Greet from "./Greet";
import Herosection from "./Herosection";
import Navbar from "./Navbar";
import VideoSection from "./Promosection";
import ShowcaseCarousel from "./Showcasesection";
import SilverLining from "./SilverLining";

export default function App(){
    return(
        <div>
            <Navbar/>
            <Herosection/>
            <ShowcaseCarousel/>
            <Greet/>
            <VideoSection/>
            <SilverLining/>
            <Footer/>
        </div>
    )
}