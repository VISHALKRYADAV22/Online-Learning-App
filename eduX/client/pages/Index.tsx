import { Link } from "react-router-dom";
import { ArrowRight, Zap, Target, BookOpen, Brain } from "lucide-react";
import Header from "@/components/Header";

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-learning">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-border mb-6">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Learning</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Master Any Subject with <span className="text-primary">AI Learning Plans</span>
          </h1>

          <p className="text-xl text-foreground/70 mb-8 leading-relaxed">
            Get personalized, structured learning paths for any topic. Our AI analyzes your goals and creates a step-by-step plan tailored just for you.
          </p>

          <Link
            to="/planner"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            Start Creating Your Plan
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose LearnAI?</h2>
          <p className="text-lg text-foreground/60">Everything you need for effective learning</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="glass rounded-xl p-8 border border-white/20 hover:border-primary/30 transition-all hover:scale-105 duration-300">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">AI-Generated Plans</h3>
            <p className="text-foreground/70">
              Get intelligent, personalized learning plans powered by advanced AI that understands your learning goals.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="glass rounded-xl p-8 border border-white/20 hover:border-primary/30 transition-all hover:scale-105 duration-300">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Structured Learning Paths</h3>
            <p className="text-foreground/70">
              Follow clear, step-by-step paths with realistic timeframes and milestones to keep you on track.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="glass rounded-xl p-8 border border-white/20 hover:border-primary/30 transition-all hover:scale-105 duration-300">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Resource Recommendations</h3>
            <p className="text-foreground/70">
              Get curated recommendations for books, courses, and resources tailored to your learning path.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="space-y-8">
            {/* Step 1 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-primary text-primary-foreground font-bold text-lg">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Tell Us Your Goal</h3>
                <p className="text-foreground/70">
                  Enter the subject you want to learn, your learning goals, and your available time frame.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-primary text-primary-foreground font-bold text-lg">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">AI Generates Your Plan</h3>
                <p className="text-foreground/70">
                  Our AI instantly creates a personalized learning path with structured steps and resources.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-primary text-primary-foreground font-bold text-lg">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Follow Your Path</h3>
                <p className="text-foreground/70">
                  Follow the structured learning path and achieve your learning goals faster than ever.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            to="/planner"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            Create Your First Plan
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl p-12 md:p-20 text-center border border-primary/30">
          <h2 className="text-4xl font-bold text-foreground mb-4">Ready to Transform Your Learning?</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Join thousands of learners who are using AI to accelerate their education and master new skills faster.
          </p>
          <Link
            to="/planner"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            Get Started Now
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white/30 backdrop-blur-sm py-8 mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center text-foreground/60">
            <p>&copy; 2024 LearnAI. Powered by advanced AI technology.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
