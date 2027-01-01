import { SubjectArt, subjectSlugs } from "./SubjectArt";

export const PlateWall = () => (
  <div aria-hidden="true" className="mx-auto grid w-full max-w-[min(620px,110dvh)] grid-cols-6 gap-3 lg:grid-cols-3 lg:gap-5">
    {subjectSlugs.map((subject) => <SubjectArt key={subject} subject={subject} compact />)}
  </div>
);
