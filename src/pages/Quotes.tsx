import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, RefreshCw, Quote as QuoteIcon } from "lucide-react";

interface Quote {
  id: string;
  quote_text: string;
  author: string | null;
  category: string | null;
}

const Quotes = () => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    try {
      const { data, error } = await supabase
        .from("quotes")
        .select("*")
        .eq("is_active", true);

      if (error) throw error;
      
      if (data && data.length > 0) {
        setQuotes(data);
        setCurrentQuote(data[Math.floor(Math.random() * data.length)]);
      }
    } catch (error: any) {
      toast({
        title: "Error loading quotes",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getRandomQuote = () => {
    if (quotes.length > 0) {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setCurrentQuote(randomQuote);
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

      <div className="container max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent items-center justify-center mb-4 shadow-[var(--shadow-soft)]">
            <QuoteIcon className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Daily Motivation</h1>
          <p className="text-muted-foreground">
            Get inspired to achieve your goals
          </p>
        </div>

        {currentQuote ? (
          <Card className="p-8 rounded-3xl border-border/50 shadow-[var(--shadow-card)] mb-6">
            <div className="text-center space-y-6">
              <QuoteIcon className="w-12 h-12 mx-auto text-primary/20" />
              <blockquote className="text-2xl font-medium leading-relaxed">
                "{currentQuote.quote_text}"
              </blockquote>
              {currentQuote.author && (
                <p className="text-muted-foreground font-medium">
                  — {currentQuote.author}
                </p>
              )}
              {currentQuote.category && (
                <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {currentQuote.category}
                </span>
              )}
            </div>
          </Card>
        ) : (
          <Card className="p-8 text-center rounded-3xl border-border/50 shadow-[var(--shadow-card)] mb-6">
            <p className="text-muted-foreground">No quotes available yet</p>
          </Card>
        )}

        <Button
          onClick={getRandomQuote}
          className="w-full rounded-xl bg-gradient-to-r from-primary to-accent"
          size="lg"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Get New Quote
        </Button>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>💎 Premium users get 10 daily quotes</p>
          <p>✨ Elite users get unlimited quotes</p>
        </div>
      </div>
    </div>
  );
};

export default Quotes;