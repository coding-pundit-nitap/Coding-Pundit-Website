import { ContentColumn, Reveal, SectionHeader } from '@/components';
import {
  FACULTY_COORDINATOR_ROLE,
  getCurrentLeadershipTerm,
  getFacultyCoordinator,
  getPastLeadershipTerms,
  LEADERSHIP_ROLES,
  LeaderCard,
} from '@/features/leadership';

import {
  LEADERSHIP_DESCRIPTION,
  LEADERSHIP_EYEBROW,
  LEADERSHIP_SESSION_LABEL,
  LEADERSHIP_TITLE,
} from './LeadershipSection.constants';
import { PastLeadersBoard } from './PastLeadersBoard';

export async function LeadershipSection() {
  const [facultyCoordinator, currentTerm, pastTerms] = await Promise.all([
    getFacultyCoordinator(),
    getCurrentLeadershipTerm(),
    getPastLeadershipTerms(),
  ]);

  return (
    <section id="leadership" className="border-border bg-muted/60 border-b py-16 sm:py-24">
      <ContentColumn>
        <SectionHeader
          eyebrow={LEADERSHIP_EYEBROW}
          title={LEADERSHIP_TITLE}
          description={LEADERSHIP_DESCRIPTION}
          action={
            currentTerm && (
              <p className="border-border bg-card text-muted-foreground w-fit rounded-full border px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.12em]">
                {LEADERSHIP_SESSION_LABEL} {currentTerm.session}
              </p>
            )
          }
        />

        <Reveal as="ul" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <li>
            <LeaderCard
              leader={facultyCoordinator}
              roleLabel={FACULTY_COORDINATOR_ROLE.label}
              duty={FACULTY_COORDINATOR_ROLE.duty}
              tone="inverted"
            />
          </li>
          {LEADERSHIP_ROLES.map(({ key, label, duty }) => {
            const leader = currentTerm?.[key];

            return (
              leader && (
                <li key={key}>
                  <LeaderCard leader={leader} roleLabel={label} duty={duty} />
                </li>
              )
            );
          })}
        </Reveal>

        <PastLeadersBoard terms={pastTerms} />
      </ContentColumn>
    </section>
  );
}
