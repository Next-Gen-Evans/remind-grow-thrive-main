import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Crown, Zap, Star } from "lucide-react";
import type { User } from "@supabase/supabase-js";

interface Profile {
  full_name: string | null;
  email: string;
  subscription_tier: "free" | "premium" | "elite";
  subscription_expires_at: string | null;
}

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      setUser(user);

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error: any) {
      toast({
        title: "Error loading profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "premium":
        return <Zap className="w-5 h-5" />;
      case "elite":
        return <Crown className="w-5 h-5" />;
      default:
        return <Star className="w-5 h-5" />;
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "premium":
        return "from-blue-500 to-cyan-500";
      case "elite":
        return "from-purple-500 to-pink-500";
      default:
        return "from-gray-400 to-gray-600";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--gradient-hero)' }}>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20" style={{ background: 'var(--gradient-hero)' }}>
      <div className="bg-card/80 backdrop-blur border-b border-border/50 sticky top-0 z-10">
        <div className="container max-w-4xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/home")}
            className="rounded-xl"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      <div className="container max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Profile Card */}
        <Card className="rounded-2xl border-border/50 shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Name</p>
              <p className="font-medium">{profile?.full_name || "Not set"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Email</p>
              <p className="font-medium">{profile?.email}</p>
            </div>
          </CardContent>
        </Card>

        {/* Current Plan */}
        <Card className="rounded-2xl border-border/50 shadow-[var(--shadow-card)]">
          <CardHeader>
            <CardTitle>Current Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`p-4 rounded-xl bg-gradient-to-r ${getTierColor(profile?.subscription_tier || "free")} text-white flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                {getTierIcon(profile?.subscription_tier || "free")}
                <div>
                  <p className="font-bold text-lg capitalize">
                    {profile?.subscription_tier || "free"}
                  </p>
                  <p className="text-sm opacity-90">
                    {profile?.subscription_tier === "free" && "Max 3 reminders"}
                    {profile?.subscription_tier === "premium" && "$6.99/month"}
                    {profile?.subscription_tier === "elite" && "$12/month"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subscription Plans */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Upgrade Your Plan</h2>
          
          {/* Premium Plan */}
          <Card className="rounded-2xl border-border/50 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Premium</h3>
                    <p className="text-2xl font-bold">$6.99<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                  </div>
                </div>
              </div>
              <ul className="space-y-2 mb-4 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Unlimited reminders
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Cloud sync
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  AI habit suggestions
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  10 motivational quotes daily
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Custom notification tones
                </li>
              </ul>
              <Button className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500">
                Upgrade to Premium
              </Button>
            </CardContent>
          </Card>

          {/* Elite Plan */}
          <Card className="rounded-2xl border-primary/50 shadow-[var(--shadow-card)]">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Crown className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Elite</h3>
                    <p className="text-2xl font-bold">$12<span className="text-sm font-normal text-muted-foreground">/month</span></p>
                  </div>
                </div>
              </div>
              <ul className="space-y-2 mb-4 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Everything in Premium
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Voice reminders
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Smart stats dashboard
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Auto backup
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Cross-device sync
                </li>
              </ul>
              <Button className="w-full rounded-xl bg-gradient-to-r from-purple-500 to-pink-500">
                Upgrade to Elite
              </Button>
            </CardContent>
          </Card>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Payment methods: M-Pesa, PayPal, Crypto (USDT/BTC)
        </p>
      </div>
    </div>
  );
};

export default Profile;