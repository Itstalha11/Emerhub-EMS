import { Check } from "lucide-react";

interface ServiceStep {
  label: string;
  status: "completed" | "current" | "upcoming";
}

interface ActiveService {
  id: number;
  serviceName: string;
  entityName: string;
  currentStep: number;
  totalSteps: number;
  currentStepName: string;
  steps: ServiceStep[];
  estimatedCompletion: string;
  lastUpdated: string;
  updatedBy: string;
  updatedByRole: string;
}

interface ServiceProgressTrackerProps {
  services: ActiveService[];
}

export function ServiceProgressTracker({
  services,
}: ServiceProgressTrackerProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[17px] font-semibold text-gray-900">
          Active Services
        </h2>
        <span className="text-[12px] text-gray-400">
          {services.length} in progress
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.id}
            className="rounded-xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all"
          >
            <div className="mb-4">
              <h3 className="text-[14px] font-medium text-gray-900">
                {service.serviceName}
              </h3>
              <p className="text-[12px] text-gray-500 mt-0.5">
                {service.entityName}
              </p>
            </div>

            {/* Progress bar */}
            <div className="flex items-center gap-1 mb-4">
              {service.steps.map((step, idx) => (
                <div key={idx} className="flex items-center flex-1 last:flex-none">
                  {step.status === "completed" ? (
                    <div className="w-3 h-3 rounded-full bg-gray-900 flex items-center justify-center shrink-0">
                      <Check className="h-2 w-2 text-white" />
                    </div>
                  ) : step.status === "current" ? (
                    <div className="w-3.5 h-3.5 rounded-full border-[3px] border-gray-900 shrink-0" />
                  ) : (
                    <div className="w-3 h-3 rounded-full border-2 border-gray-200 shrink-0" />
                  )}
                  {idx < service.steps.length - 1 && (
                    <div
                      className={`flex-1 h-px mx-1.5 ${
                        step.status === "completed"
                          ? "bg-gray-900"
                          : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-1">
              <p className="text-[13px] font-medium text-gray-800">
                Step {service.currentStep} of {service.totalSteps} &mdash;{" "}
                {service.currentStepName}
              </p>
              <p className="text-[12px] text-gray-400">
                Est. {service.estimatedCompletion} &middot; Updated{" "}
                {service.lastUpdated}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
