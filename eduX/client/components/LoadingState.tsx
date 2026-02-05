import { BookOpen } from "lucide-react";

export default function LoadingState() {
  return (
    <div className="w-full h-full min-h-96 flex flex-col items-center justify-center gap-6 p-8">
      <div className="relative w-20 h-20">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-secondary animate-spin" />

        {/* Middle ring */}
        <div className="absolute inset-2 rounded-full border-3 border-transparent border-b-primary/50 animate-spin animation-reverse" 
          style={{ animationDirection: 'reverse', animation: 'spin 3s linear infinite' }} />

        {/* Icon center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <BookOpen className="h-10 w-10 text-primary animate-pulse-subtle" />
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Generating Your Learning Plan
        </h3>
        <p className="text-sm text-foreground/60 max-w-sm">
          Our AI is analyzing your goals and creating a personalized learning path just for you...
        </p>
      </div>

      {/* Animated dots */}
      <div className="flex gap-2 mt-4">
        <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0s" }} />
        <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.2s" }} />
        <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.4s" }} />
      </div>
    </div>
  );
}
