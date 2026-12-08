import Navbar from "../components/website/Navbar";
import Footer from "../components/website/Footer";
import GhostCursor from "../components/website/components/GhostCursor";
import BloodDropAnimation from "../components/website/components/BloodDropAnimation";
import SwarmCursor from "../components/website/components/SwarmCursor";
import Loader from "../components/common/Loader";
import SplashCursor from "../components/website/components/SplashCursor";
import { Toaster } from "react-hot-toast";

export default function WebsiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
  
        {/* <Loader/> */}
        {/* <SplashCursor
              rainbow={false}
              size={1}
              force={1}
              swirl={3}
              trail={1}
              clickSplash
              colorSpeed={1}
              intensity={1}
              momentum={1}
              shading={1}
              glow={0}
              quality="high"
              intro
              contained={false}
            /> */}
        {children}

          <Toaster
    position="top-right"
    reverseOrder={false}
    toastOptions={{
      duration: 3000,
      style: {
        borderRadius: "12px",
        background: "#ffffff",
        color: "#333333",
        fontSize: "14px",
        fontWeight: "500",
        boxShadow: "0 8px 25px rgba(220,38,38,0.12)",
      },
      success: {
        iconTheme: {
          primary: "#dc2626",
          secondary: "#ffffff",
        },
      },
      error: {
        iconTheme: {
          primary: "#dc2626",
          secondary: "#ffffff",
        },
      },
    }}
  />
      </main>
      <Footer />
    </>
  );
}



 {/* <GhostCursor
          color="#B00000"
          size={80}
          trailLength={50}
          inertia={0.5}
          turbulence={0.5}
          drift={0.3}
          bloomStrength={0.6}
          grainIntensity={0.05}
          detail={1}
          brightness={1}
          bloomRadius={1}
          edgeIntensity={0}
          fadeDelayMs={1000}
          fadeDurationMs={1500}
          clickPuff
          intro
      /> */}
      {/* <BloodDropAnimation /> */}

   {/* <SwarmCursor
          count={800}
          size={2.8}
          shape="dot"
          color="#B00000"
          accentColor="#FF4D6D"
          spread={90}
          speed={1}
          swirl={0.6}
          tail={0.5}
          trail={0.8}
          wander={0.5}
          depth={0.7}
          idle="roam"
          clickEffect="burst"
          intro={true}
          enabled={true}
          lightMode={false}
          className="global-swarm-cursor"
          style={{
            position: "fixed",
            inset: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 5,
            pointerEvents: "none",
          }}
        /> */}