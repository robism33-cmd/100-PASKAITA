import "bootstrap/dist/css/bootstrap.min.css";
import jsonData from "./data/data.json";
import { useState, useEffect } from "react";

import Navigation from "./pages/navigation/Navigation";
import Header from "./pages/header/Header";
import Features from "./pages/features/Features";
import About from "./pages/about/About";
import Services from "./pages/services/Services";
import Gallery from "./pages/gallery/Gallery";
import Feedback from "./pages/feedback/Feedback";
import Team from "./pages/team/Team";
import Footer from "./pages/footer/footer";
import Contacts from "./pages/contacts/Contacts";

function App() {
  const [landingPageData, setLandingPageData] = useState(null);

  useEffect(() => {
    setLandingPageData(jsonData);
  }, []);

  if (!landingPageData) return null;

  return (
    <>
      <Navigation
        title={landingPageData.navigation.title}
        navItems={landingPageData.navigation.navigationItems}
      />

      <Header
        title={landingPageData.header.title}
        subtitle={landingPageData.header.subtitle}
        buttonText={landingPageData.header.buttonText}
      />

      <Features
        title={landingPageData.features.title}
        featureItems={landingPageData.features.featureItems}
      />

      <About
        title={landingPageData.about.title}
        description={landingPageData.about.description}
        whyUsTitle={landingPageData.about.whyUsTitle}
        whyUsItems={landingPageData.about.whyUsItems}
      />

      <Services
        title={landingPageData.services.title}
        description={landingPageData.services.description}
        serviceItems={landingPageData.services.serviceItems}
      />

      <Gallery
        title={landingPageData.gallery.title}
        description={landingPageData.gallery.description}
        galleryItems={landingPageData.gallery.images}
      />

      <Feedback
        title={landingPageData.feedback.title}
        feedbackItems={landingPageData.feedback.feedbackItems}
      />

      <Team
        title={landingPageData.team.title}
        description={landingPageData.team.description}
        teamMembers={landingPageData.team.members}
      />
      <Contacts
        title={landingPageData.contact.title}
        description={landingPageData.contact.description}
        contactInfo={landingPageData.contact.contactInfo}
        socialIcons={landingPageData.contact.socialIcons}
      />
      <Footer title={landingPageData.footer.title} />
    </>
  );
}

export default App;
