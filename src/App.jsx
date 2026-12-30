import { useState, useCallback, useEffect } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { AboutSection } from './components/AboutSection.jsx';
import { ServicesSection } from './components/ServicesSection.jsx';
import { TrainingSection } from './components/TrainingSection.jsx';
import { ProductSection } from './components/ProductSection.jsx';
import { ApproachSection } from './components/ApproachSection.jsx';
import { ClientsSection } from './components/ClientsSection.jsx';
import { CtaBanner } from './components/CtaBanner.jsx';
import { ContactSection } from './components/ContactSection.jsx';
import { CareersPage } from './components/CareersPage.jsx';
import { Footer } from './components/Footer.jsx';
import { ServiceDrawer } from './components/ServiceDrawer.jsx';
import { ClientDrawer } from './components/ClientDrawer.jsx';
import { TrainingDrawer } from './components/TrainingDrawer.jsx';
import { ApplicationDrawer } from './components/ApplicationDrawer.jsx';
import { SERVICES } from './data/content.js';

export default function App() {
  const [currentView, setCurrentView] = useState(() =>
    window.location.hash === '#careers' ? 'careers' : 'home'
  );
  const [selectedService, setSelectedService] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [activeStage, setActiveStage] = useState('startup');
  const [preselectedStage, setPreselectedStage] = useState('startup');
  const [preselectedServices, setPreselectedServices] = useState([]);
  const [preselectedNote, setPreselectedNote] = useState('');
  const [selectionVersion, setSelectionVersion] = useState(0);

  // Sync browser back/forward navigation with #careers hash
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#careers') {
        setCurrentView('careers');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToElement = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId) => {
      if (currentView !== 'home') {
        setCurrentView('home');
        window.history.pushState(null, '', sectionId === 'top' ? '#' : `#${sectionId}`);
        setTimeout(() => scrollToElement(sectionId), 60);
      } else {
        scrollToElement(sectionId);
      }
    },
    [currentView, scrollToElement]
  );

  const handleOpenCareers = useCallback(() => {
    setCurrentView('careers');
    window.history.pushState(null, '', '#careers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartProject = useCallback(() => {
    handleNavigateSection('contact');
  }, [handleNavigateSection]);

  const handleRequestService = useCallback(
    (serviceTitle) => {
      setSelectedService(null);
      setPreselectedServices([serviceTitle]);
      setPreselectedNote('');
      setSelectionVersion((v) => v + 1);
      handleNavigateSection('contact');
    },
    [handleNavigateSection]
  );

  const handleSelectServiceById = useCallback((serviceId) => {
    const match = SERVICES.find((s) => s.id === serviceId);
    if (match) {
      setSelectedService(match);
    }
  }, []);

  const handleEnrollTraining = useCallback(
    (program) => {
      setSelectedProgram(null);
      setPreselectedServices([]);
      setPreselectedNote(
        `I would like to enroll or receive the syllabus for your ${program.title} training program.`
      );
      setSelectionVersion((v) => v + 1);
      handleNavigateSection('contact');
    },
    [handleNavigateSection]
  );

  const handleRequestProductDemo = useCallback(() => {
    setPreselectedServices(['Custom Software Development']);
    setPreselectedNote(
      'I would like to schedule a walkthrough of the Codeo Smart Platform for our team.'
    );
    setSelectionVersion((v) => v + 1);
    handleNavigateSection('contact');
  }, [handleNavigateSection]);

  const handleDiscussStage = useCallback(
    (stage, recommendedServices) => {
      setPreselectedStage(stage);
      setPreselectedServices(recommendedServices);
      setPreselectedNote('');
      setSelectionVersion((v) => v + 1);
      handleNavigateSection('contact');
    },
    [handleNavigateSection]
  );

  const handleInquireSimilarClient = useCallback(
    (client) => {
      setSelectedClient(null);
      setPreselectedServices(
        client.type === 'mou'
          ? ['IT Consulting & Digital Strategy']
          : ['Custom Software Development', 'Mobile & Web App Development']
      );
      setPreselectedNote(
        `Interested in discussing a project similar to your ${client.fullName} engagement (${client.sector}).`
      );
      setSelectionVersion((v) => v + 1);
      handleNavigateSection('contact');
    },
    [handleNavigateSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0E27]">
      <Navbar
        currentView={currentView}
        onNavigateSection={handleNavigateSection}
        onOpenCareers={handleOpenCareers}
        onStartProject={handleStartProject}
      />

      <main className="flex-1">
        {currentView === 'careers' ? (
          <CareersPage
            onBackHome={() => handleNavigateSection('top')}
            onApplyRole={setSelectedRole}
          />
        ) : (
          <>
            <HeroSection
              onNavigateSection={handleNavigateSection}
              onOpenCareers={handleOpenCareers}
            />

            <AboutSection />

            <ServicesSection onSelectService={setSelectedService} />

            <TrainingSection onSelectProgram={setSelectedProgram} />

            <ProductSection onRequestDemo={handleRequestProductDemo} />

            <ApproachSection
              activeStage={activeStage}
              onStageChange={setActiveStage}
              onDiscussStage={handleDiscussStage}
            />

            <ClientsSection onSelectClient={setSelectedClient} />

            <CtaBanner onStartProject={handleStartProject} />

            <ContactSection
              preselectedStage={preselectedStage}
              preselectedServices={preselectedServices}
              preselectedNote={preselectedNote}
              selectionVersion={selectionVersion}
            />
          </>
        )}
      </main>

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenCareers={handleOpenCareers}
        onSelectServiceById={handleSelectServiceById}
      />

      <ServiceDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestService={handleRequestService}
      />

      <ClientDrawer
        client={selectedClient}
        onClose={() => setSelectedClient(null)}
        onInquireSimilar={handleInquireSimilarClient}
      />

      <TrainingDrawer
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onEnroll={handleEnrollTraining}
      />

      <ApplicationDrawer
        role={selectedRole}
        onClose={() => setSelectedRole(null)}
      />
    </div>
  );
}
