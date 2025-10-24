import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bell, Sparkles, Calendar, Zap } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--gradient-hero)' }}>
      <div className="max-w-2xl text-center space-y-8">
        <div className="inline-flex w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-accent items-center justify-center mb-4 shadow-[var(--shadow-card)] animate-pulse">
          <Bell className="w-10 h-10 text-primary-foreground" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-tight">
          RemindMe Daily
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-md mx-auto">
          Your smart personal reminder and habit tracker. Never forget what matters most.
        </p>

        <div className="flex flex-wrap gap-4 justify-center items-center text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>Daily Reminders</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>AI Suggestions</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            <span>Smart Habits</span>
          </div>
        </div>

        <div className="flex gap-4 justify-center pt-4">
          <Button
            onClick={() => navigate("/auth")}
            size="lg"
            className="rounded-xl bg-gradient-to-r from-primary to-accent px-8"
          >
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
