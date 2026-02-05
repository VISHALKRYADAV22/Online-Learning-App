import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface PlanFormProps {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

export interface FormData {
  topic: string;
  goal: string;
  experienceLevel: string;
  timeframe: string;
}

export default function PlanForm({ onSubmit, isLoading }: PlanFormProps) {
  const [formData, setFormData] = useState<FormData>({
    topic: "",
    goal: "",
    experienceLevel: "intermediate",
    timeframe: "4weeks",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.topic.trim() && formData.goal.trim()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      {/* Topic Input */}
      <div>
        <label htmlFor="topic" className="block text-sm font-semibold text-foreground mb-2">
          What do you want to learn?
        </label>
        <input
          id="topic"
          type="text"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          placeholder="e.g., Python Programming, Machine Learning, Web Development"
          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          disabled={isLoading}
          required
        />
      </div>

      {/* Goal Input */}
      <div>
        <label htmlFor="goal" className="block text-sm font-semibold text-foreground mb-2">
          What's your learning goal?
        </label>
        <textarea
          id="goal"
          name="goal"
          value={formData.goal}
          onChange={handleChange}
          placeholder="e.g., Build a web application, get a promotion, start a new career..."
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
          disabled={isLoading}
          required
        />
      </div>

      {/* Experience Level */}
      <div>
        <label htmlFor="experienceLevel" className="block text-sm font-semibold text-foreground mb-2">
          Your experience level
        </label>
        <select
          id="experienceLevel"
          name="experienceLevel"
          value={formData.experienceLevel}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          disabled={isLoading}
        >
          <option value="beginner">Beginner - I'm starting from scratch</option>
          <option value="intermediate">Intermediate - I have some knowledge</option>
          <option value="advanced">Advanced - I have significant experience</option>
        </select>
      </div>

      {/* Timeframe */}
      <div>
        <label htmlFor="timeframe" className="block text-sm font-semibold text-foreground mb-2">
          How long do you have to learn?
        </label>
        <select
          id="timeframe"
          name="timeframe"
          value={formData.timeframe}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          disabled={isLoading}
        >
          <option value="2weeks">2 weeks</option>
          <option value="4weeks">4 weeks</option>
          <option value="8weeks">8 weeks</option>
          <option value="12weeks">12 weeks</option>
          <option value="6months">6 months</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || !formData.topic.trim() || !formData.goal.trim()}
        className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            <span>Generating Plan...</span>
          </>
        ) : (
          <>
            <span>Generate My Learning Plan</span>
            <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>
    </form>
  );
}
