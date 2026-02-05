import { useState } from "react";
import Header from "@/components/Header";
import PlanForm, { FormData } from "@/components/PlanForm";
import PlanDisplay from "@/components/PlanDisplay";
import LoadingState from "@/components/LoadingState";
import { GeneratePlanResponse } from "@shared/api";

export default function Planner() {
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<GeneratePlanResponse | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setIsLoading(true);
    setPlan(null);

    try {
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: formData.topic,
          goal: formData.goal,
          experienceLevel: formData.experienceLevel,
          timeframe: formData.timeframe,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate plan");
      }

      const data = (await response.json()) as GeneratePlanResponse;
      setPlan(data);
    } catch (error) {
      console.error("Error generating plan:", error);
      alert(
        "Failed to generate your learning plan. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = () => {
    setPlan(null);
  };

  return (
    <div className="min-h-screen bg-gradient-learning">
      <Header />

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Form Section */}
          <div className="animate-slide-in">
            <div className="sticky top-24 space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Create Your Learning Plan
                </h1>
                <p className="text-lg text-foreground/60">
                  Tell us what you want to learn and we'll create a personalized plan for you.
                </p>
              </div>

              <div className="glass rounded-xl p-8 border border-white/20">
                <PlanForm onSubmit={handleSubmit} isLoading={isLoading} />
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div>
            {isLoading ? (
              <div className="glass rounded-xl p-8 border border-white/20 min-h-96">
                <LoadingState />
              </div>
            ) : plan ? (
              <div className="glass rounded-xl p-8 border border-white/20">
                <PlanDisplay
                  steps={plan.steps}
                  totalTime={plan.totalTime}
                  onRefine={handleRefine}
                />
              </div>
            ) : (
              <div className="glass rounded-xl p-8 border border-white/20 min-h-96 flex flex-col items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🚀</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Ready to Start?
                  </h3>
                  <p className="text-foreground/60 max-w-sm">
                    Fill in the form on the left to generate your personalized learning plan powered by AI.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="mt-20 py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* FAQ 1 */}
            <div className="glass rounded-lg p-6 border border-white/20">
              <h3 className="font-semibold text-foreground mb-2">How does this work?</h3>
              <p className="text-sm text-foreground/70">
                We use advanced AI to analyze your learning goals and create a personalized learning plan with structured steps, estimated time, and resource recommendations.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="glass rounded-lg p-6 border border-white/20">
              <h3 className="font-semibold text-foreground mb-2">Can I modify the plan?</h3>
              <p className="text-sm text-foreground/70">
                You can copy your plan and modify it as needed. You can also regenerate plans by changing your inputs.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="glass rounded-lg p-6 border border-white/20">
              <h3 className="font-semibold text-foreground mb-2">Is this free?</h3>
              <p className="text-sm text-foreground/70">
                Yes! Creating learning plans is completely free. We want to make learning accessible to everyone.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="glass rounded-lg p-6 border border-white/20">
              <h3 className="font-semibold text-foreground mb-2">How accurate are the plans?</h3>
              <p className="text-sm text-foreground/70">
                Our AI creates realistic, actionable plans based on learning science principles. Adjust based on your personal pace and needs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
