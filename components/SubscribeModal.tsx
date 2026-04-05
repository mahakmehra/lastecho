"use client";

import { useCallback, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

type SubscribeModalProps = {
  open: boolean;
  onClose: () => void;
  /** e.g. "adopt_support" | "landing" */
  source?: string;
};

export function SubscribeModal({
  open,
  onClose,
  source = "adopt_support",
}: SubscribeModalProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  const reset = useCallback(() => {
    setEmail("");
    setStatus("idle");
    setMessage("");
  }, []);

  const handleClose = useCallback(() => {
    reset();
    onClose();
  }, [onClose, reset]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong.");
        return;
      }
      setStatus("done");
      setMessage(data.message ?? "Thanks — you are subscribed.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Try again.");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="subscribe-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={(ev) => {
            if (ev.target === ev.currentTarget) handleClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel w-full max-w-md rounded-3xl border border-white/10 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
          >
            <h2
              id="subscribe-title"
              className="font-headline text-xl font-bold text-on-background"
            >
              Adopt / Support
            </h2>
            <p className="mt-2 text-sm text-on-surface-variant">
              Get updates on conservation actions and LastEcho alerts. We will
              only use your email for this list.
            </p>
            {status === "done" ? (
              <p className="mt-6 text-sm text-primary">{message}</p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                <label className="flex flex-col gap-2 text-sm">
                  <span className="text-on-surface-variant">Email</span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-xl border border-white/10 bg-surface-container/80 px-4 py-3 text-on-background placeholder:text-on-surface-variant/50 focus:border-primary/50 focus:outline-none"
                  />
                </label>
                {status === "error" && (
                  <p className="text-sm text-error">{message}</p>
                )}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 rounded-full border border-white/15 py-3 text-sm font-bold uppercase tracking-widest text-on-surface-variant transition hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="flex-1 rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-widest text-on-primary shadow-[0_4px_20px_rgba(161,208,196,0.25)] transition hover:brightness-110 disabled:opacity-60"
                  >
                    {status === "loading" ? "Saving…" : "Subscribe"}
                  </button>
                </div>
              </form>
            )}
            {status === "done" && (
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-widest text-on-primary"
              >
                Close
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
