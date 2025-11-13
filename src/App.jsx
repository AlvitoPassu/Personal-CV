import Navbar from "./components/navigation/Navbar";
import PageLayout from "./components/layout/PageLayout";
import HeroSection from "./components/sections/HeroSection";
import SubjectsSection from "./components/sections/SubjectsSection";
import EducationSection from "./components/sections/EducationSection";
import SkillsSection from "./components/sections/SkillsSection";
import PositionsSection from "./components/sections/PositionsSection";
import ContactSection from "./components/sections/ContactSection";
import HobbiesSection from "./components/sections/HobbiesSection";
import PageFooter from "./components/layout/PageFooter";
import LoadingState from "./components/shared/LoadingState";
import ErrorState from "./components/shared/ErrorState";
import { useResumeData } from "./hooks/useResumeData";

function App() {
  const { data, loading, error } = useResumeData();

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState message={error.message} />;
  }

  const {
    profile,
    navigation,
    subjects,
    education,
    skills,
    positions,
    contact,
    hobbies,
    socials
  } = data ?? {};

  return (
    <>
      <Navbar links={navigation} brand={profile?.brand ?? "My CV"} />
      <PageLayout>
        <HeroSection profile={profile} socials={socials} />
        <SubjectsSection subjects={subjects} />
        <EducationSection education={education} />
        <SkillsSection skills={skills} />
        <PositionsSection positions={positions} />
        <ContactSection contact={contact} />
        <HobbiesSection hobbies={hobbies} />
        <PageFooter socials={socials} name={profile?.name} />
      </PageLayout>
    </>
  );
}

export default App;
