import { Clock, BookMarked, CheckCircle2 } from "lucide-react";

export interface LearningStep {
  title: string;
  description: string;
  resources: string[];
  estimatedTime: string;
  difficulty?: string;
}

interface PlanDisplayProps {
  steps: LearningStep[];
  totalTime: string;
  onRefine?: () => void;
}

export default function PlanDisplay({ steps, totalTime, onRefine }: PlanDisplayProps) {
  return (
    <div className="w-full space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-foreground">Your Personalized Learning Plan</h2>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-foreground/70">
            <Clock className="h-4 w-4 text-primary" />
            <span>Total Time: <strong>{totalTime}</strong></span>
          </div>
          <div className="flex items-center gap-2 text-foreground/70">
            <BookMarked className="h-4 w-4 text-primary" />
            <span>{steps.length} Steps</span>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className="glass rounded-xl p-6 border border-white/20 hover:border-primary/30 transition-all duration-300 group"
          >
            {/* Step Header */}
            <div className="flex gap-4 items-start mb-4">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
                  {index + 1}
                </div>
              </div>
              <div className="flex-grow">
                <div className="flex items-baseline gap-3 mb-1">
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  {step.difficulty && (
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      step.difficulty === "Easy" ? "bg-green-100 text-green-800" :
                      step.difficulty === "Intermediate" ? "bg-yellow-100 text-yellow-800" :
                      "bg-red-100 text-red-800"
                    }`}>
                      {step.difficulty}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground/60">
                  <Clock className="h-4 w-4" />
                  <span>{step.estimatedTime}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-foreground/70 mb-4 ml-12">
              {step.description}
            </p>

            {/* Resources */}
            {step.resources && step.resources.length > 0 && (
              <div className="ml-12">
                <h4 className="text-sm font-semibold text-foreground mb-2">Resources:</h4>
                <ul className="space-y-2">
                  {step.resources.map((resource, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-foreground/70 group/item"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="group-hover/item:text-foreground transition-colors">{resource}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4">
        {onRefine && (
          <button
            onClick={onRefine}
            className="flex-1 border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-all"
          >
            Refine Plan
          </button>
        )}
        <button
          onClick={() => {
            const plans = steps.map(step => 
              `${step.title}\n${step.description}\nTime: ${step.estimatedTime}\nResources: ${step.resources.join(', ')}`
            ).join('\n\n');
            
            const text = `Learning Plan\n\nTotal Time: ${totalTime}\n\n${plans}`;
            navigator.clipboard.writeText(text);
            alert('Plan copied to clipboard!');
          }}
          className="flex-1 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-all"
        >
          Copy Plan
        </button>
      </div>

      {/* Footer Note */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-sm text-foreground/70">
        <p>
          💡 <strong>Tip:</strong> Bookmark this page or copy your plan to revisit it later. You can create multiple plans for different subjects!
        </p>
      </div>
    </div>
  );
}
