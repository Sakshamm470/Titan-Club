import { useState, FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email.");
      return;
    }
    setDone(true);
    toast.success("Welcome to the Titan circle.");
    setTimeout(() => setDone(false), 3000);
    setEmail("");
  };

  return (
    <form onSubmit={onSubmit} className="flex w-full">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="flex-1 min-w-0 rounded-l-sm border border-r-0 border-border bg-input px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-r-sm bg-primary px-4 text-primary-foreground transition-colors hover:bg-primary/90"
        aria-label="Subscribe"
      >
        {done ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
      </button>
    </form>
  );
}
