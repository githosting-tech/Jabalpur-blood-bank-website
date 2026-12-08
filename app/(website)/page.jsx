
import SponsorsSection from "../components/website/components/SponsorsSection";
import DonationBanner from "../components/website/components/DonationBanner";
import Hero from "../components/website/Hero";

import BloodAvailability from "../components/website/components/BloodAvailability";
import WhyChooseUs from "../components/website/components/WhyChooseUs";
import DonationCampaign from "../components/website/components/DonationCampaign";
import Gallery from "../components/website/components/Gallery";
import DonorCTA from "../components/website/components/DonorCTA";
import QuickActions from "../components/website/components/QuickActions";

export default function HomePage() {
  return (
    <div>
      {/* hero section  */}
      <Hero />
      <QuickActions/>
      <BloodAvailability />
      <WhyChooseUs />
      <SponsorsSection />
    
      <Gallery />
     
    </div>
  );
}
