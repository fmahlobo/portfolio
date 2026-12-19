import type { CSSProperties } from "react";

const steps = [
  { label: "Collect", detail: "Signals, sensors & source data" },
  { label: "Model", detail: "LLMs, machine learning & analytics" },
  { label: "Integrate", detail: "APIs, agents & private servers" },
  { label: "Present", detail: "Web & desktop products" },
];

/**
 * A quiet editorial diagram of the working method:
 * Collect → Model → Integrate → Present.
 */
export default function SystemsFlow() {
  return (
    <ol
      aria-label="Working method: collect, model, integrate, present"
      className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4"
    >
      {steps.map((step, index) => (
        <li key={step.label} className="flow-step relative">
          <div className="relative z-[1] flex items-center gap-3">
            <span
              className="flow-node"
              style={{ "--flow-delay": `${index * 0.45}s` } as CSSProperties}
              aria-hidden="true"
            >
              <span className="flow-node-dot" />
            </span>
            <span className="relative z-[1] -ml-1 bg-paper px-1 font-mono text-xs tracking-[0.18em] text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <p className="mt-3 font-serif text-xl font-medium tracking-tight text-ink">
            {step.label}
          </p>
          <p className="mt-1 text-sm leading-6 text-muted">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}
