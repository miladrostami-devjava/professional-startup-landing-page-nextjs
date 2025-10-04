import { Fragment } from "react";
import Navbar from "@/components/Navbar";
import LandingIntro from "@/components/LandingIntro";
import Features from "@/components/Features";
import Download from "@/components/Download";
import {InfoPanel} from "@/components/InfoPanel";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Pricing from "@/components/Pricing";
import ServicesSection from "@/components/ServicesSection";
import SolutionsSection from "@/components/SolutionsSection";
import SupportSection from "@/components/SupportSection";
import Blog from "@/components/BlogPosts";
import HelpCenter from "@/components/HelpCenter";
import SearchSection from "@/components/SearchSection";

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col">

            {/* Header */}
            <header>
                <Navbar/>
            </header>
            {/* Search Bar زیر Navbar */}
            <SearchSection />


            {/* Main Section */}
            <LandingIntro/>
            <Pricing/>
            <ServicesSection/>
            <SolutionsSection/>
            <Features/>
            <Download/>
            <InfoPanel/>
            <Blog/>
            <Contact/>
            <SupportSection/>
            <HelpCenter/>
            {/* Footer */}
            <Footer/>
        </div>


    );
}
