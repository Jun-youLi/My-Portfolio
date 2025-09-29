// Filterable + modal details grid.

import AnimatedPage from "../components/AnimatedPage";
import SectionTitle from "../components/SectionTitle";
import ProjectGrid from "../components/ProjectGrid";
import { profile } from "../data/profile";

export default function Projects() {
  return (
    <AnimatedPage>
      <SectionTitle title="Selected Projects" subtitle="Explore details and tags" />
      <ProjectGrid items={profile.projects} />
    </AnimatedPage>
  );
}
