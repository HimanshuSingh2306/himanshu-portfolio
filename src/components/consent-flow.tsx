import {
  ArrowDown,
  Hospital,
  FolderHeart,
  UserRound,
  Stethoscope,
  ShieldQuestion,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";

const steps = [
  {
    icon: UserRound,
    title: "Patient opens ANVAYA",
    description: "Explore ABHA identification or guest access.",
  },
  {
    icon: Hospital,
    title: "Hospital adds a report",
    description: "Authorized staff upload a medical document.",
  },
  {
    icon: FolderHeart,
    title: "Platform organizes records",
    description: "Controlled storage groups reports by patient.",
  },
  {
    icon: Stethoscope,
    title: "Doctor requests access",
    description: "The request identifies the records needed.",
  },
  {
    icon: ShieldQuestion,
    title: "Patient reviews the request",
    description: "The patient decides whether to share those records.",
  },
];

export function ConsentFlow() {
  return (
    <section aria-labelledby="flow-title">
      <h2 id="flow-title">Proposed consent workflow</h2>
      <figure className="consent-flow">
        <ol aria-label="Proposed steps before sharing">
          {steps.map(({ icon: Icon, title, description }, i) => (
            <li key={title}>
              {i > 0 && (
                <ArrowDown size={17} aria-hidden className="flow-arrow" />
              )}
              <Icon aria-hidden />
              <div>
                <strong>{title}</strong>
                <span>{description}</span>
              </div>
            </li>
          ))}
        </ol>
        <svg
          viewBox="0 0 100 32"
          preserveAspectRatio="none"
          className="fork"
          aria-hidden
        >
          <path
            d="M50 0V13H25V32M50 13H75V32"
            fill="none"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.5"
          />
        </svg>
        <div className="decisions">
          <div>
            <CheckCircle2 aria-hidden />
            <strong>Approved</strong>
            <span>The doctor can view only the approved records.</span>
          </div>
          <div>
            <LockKeyhole aria-hidden />
            <strong>Denied</strong>
            <span>The doctor gets no access through this request.</span>
          </div>
        </div>
        <figcaption>
          Proposed system architecture — conceptual healthcare workflow, not a
          production implementation.
        </figcaption>
      </figure>
    </section>
  );
}
