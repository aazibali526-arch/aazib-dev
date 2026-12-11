import { TechStackBento } from "@/components/sections/TechStackBento";
import type { ServiceDetailPage, ServiceMotif } from "@/data/serviceDetails";

type ServiceStackProps = ServiceDetailPage["stack"] & {
  motif: ServiceMotif;
};

/** Renders the interactive architectural tech stack showcase for a single service page. */
export function ServiceStack({
  defaultSummary,
  intro,
  groups,
  motif,
}: ServiceStackProps) {
  return (
    <TechStackBento
      motif={motif}
      defaultSummary={defaultSummary}
      intro={intro}
      groups={groups}
    />
  );
}
