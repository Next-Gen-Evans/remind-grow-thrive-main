import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Bell, Plus, Quote, User as UserIcon, LogOut, Clock, Calendar } from "lucide-react";
import type { User, Session } from "@supabase/supabase-js";

interface Reminder {
  id: string;
  title: string;
  description: string | null;
  reminder_time: string;
  reminder_days: number[];
  is_active: boolean;
}

const Home = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (!session) {
        navigate("/auth");
      }
    });

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (!session) {
        navigate("/auth");
      } else {
        fetchReminders();
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const fetchReminders = async () => {
    try {
      const { data, error } = await supabase
        .from("reminders")
        .select("*")
        .order("reminder_time", { ascending: true });

      if (error) throw error;
      setReminders(data || []);
    } catch (error: any) {
      toast({
        title: "Error loading reminders",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20" style={{ background: 'var(--gradient-hero)' }}>
      {/* Header */}
      <div className="bg-card/80 backdrop-blur border-b border-border/50 sticky top-0 z-10">
        <div className="container max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">RemindMe Daily</h1>
              <p className="text-xs text-muted-foreground">Welcome back!</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl"
              onClick={() => navigate("/quotes")}
            >
              <Quote className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl"
              onClick={() => navigate("/profile")}
            >
              <UserIcon className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl"
              onClick={handleSignOut}
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 rounded-2xl border-border/50 shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{reminders.length}</p>
                <p className="text-xs text-muted-foreground">Active Reminders</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 rounded-2xl border-border/50 shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">7</p>
                <p className="text-xs text-muted-foreground">Days This Week</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Reminders List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Your Reminders</h2>
            <Button
              onClick={() => navigate("/add-reminder")}
              className="rounded-xl bg-gradient-to-r from-primary to-accent"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Reminder
            </Button>
          </div>

          {reminders.length === 0 ? (
            <Card className="p-12 text-center rounded-2xl border-border/50 shadow-[var(--shadow-soft)]">
              <Bell className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="font-semibold text-lg mb-2">No reminders yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first reminder to start building better habits
              </p>
              <Button
                onClick={() => navigate("/add-reminder")}
                className="rounded-xl bg-gradient-to-r from-primary to-accent"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Reminder
              </Button>
            </Card>
          ) : (
            <div className="space-y-3">
              {reminders.map((reminder) => (
                <Card
                  key={reminder.id}
                  className="p-4 rounded-2xl border-border/50 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition-shadow cursor-pointer"
                  onClick={() => navigate(`/edit-reminder/${reminder.id}`)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{reminder.title}</h3>
                      {reminder.description && (
                        <p className="text-sm text-muted-foreground mb-2">{reminder.description}</p>
                      )}
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{reminder.reminder_time}</span>
                        </div>
                        <div className="flex gap-1">
                          {reminder.reminder_days.map((day) => (
                            <span
                              key={day}
                              className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-medium"
                            >
                              {daysOfWeek[day - 1]?.[0]}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div
                      className={`w-3 h-3 rounded-full ${
                        reminder.is_active ? "bg-green-500" : "bg-muted"
                      }`}
                    />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;