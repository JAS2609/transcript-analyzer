"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

type SignalType = "buying_interest" | "objection" | "confusion";

interface Signal {
  type: SignalType;
  quote: string;
  tip: string;
}

const BADGE_STYLES: Record<SignalType, string> = {
  buying_interest: "bg-green-500/10 text-green-400 border-green-500/20",
  objection: "bg-red-500/10 text-red-400 border-red-500/20",
  confusion: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

const BADGE_LABELS: Record<SignalType, string> = {
  buying_interest: "Buying Interest",
  objection: "Objection",
  confusion: "Confusion",
};

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [signals, setSignals] = useState<Signal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasAnalysed, setHasAnalysed] = useState(false);

  async function handleAnalyse() {
    setLoading(true);
    setError("");
    setSignals([]);
    setHasAnalysed(false);

    try {
      const res = await fetch("/api/analyse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setSignals(data.signals);
      setHasAnalysed(true);
    } catch {
      setError("Failed to connect to the server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-background p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Transcript Analyser</h1>
      <p className="text-muted-foreground mb-8">
        Paste a meeting transcript to detect buying signals, objections, and confusion.
      </p>

      <div className="space-y-4">
        <Textarea
          placeholder="Paste your meeting transcript here..."
          className="min-h-48 resize-none"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
        />
        <Button
          onClick={handleAnalyse}
          disabled={loading || !transcript.trim()}
          className="w-full"
        >
          {loading ? "Analysing..." : "Analyse Transcript"}
        </Button>
      </div>

      {error && (
        <p className="text-red-400 text-sm mt-4">{error}</p>
      )}

      {hasAnalysed && signals.length === 0 && (
        <p className="text-muted-foreground text-sm mt-8 text-center">
          No signals detected.
        </p>
      )}

      {signals.length > 0 && (
        <div className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold">Detected Signals</h2>
          {signals.map((signal, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <Badge variant="outline" className={BADGE_STYLES[signal.type]}>
                  {BADGE_LABELS[signal.type]}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground italic">
                  &ldquo;{signal.quote}&rdquo;
                </p>
                <p className="text-sm">{signal.tip}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}