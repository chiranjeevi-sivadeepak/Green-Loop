"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type GoogleCredentialResponse = {
  credential: string;
};

type GoogleButtonOptions = {
  theme: "filled_black";
  size: "large";
  width: string;
  shape: "rectangular";
};

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: GoogleCredentialResponse) => void;
          }) => void;
          renderButton: (element: HTMLElement, options: GoogleButtonOptions) => void;
        };
      };
    };
  }
}

type GoogleAuthButtonProps = {
  role?: "Household" | "Business" | "Recycler" | "NGO";
};

export default function GoogleAuthButton({ role }: GoogleAuthButtonProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  const handleCredential = useCallback(async (response: GoogleCredentialResponse) => {
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential, role }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Google sign-in failed");
      }

      localStorage.setItem("greenloop-user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (authError: unknown) {
      setError(authError instanceof Error ? authError.message : "Google sign-in failed");
    } finally {
      setLoading(false);
    }
  }, [role, router]);

  useEffect(() => {
    if (!clientId) return;

    const initializeGoogleButton = () => {
      const button = document.getElementById("google-signin-btn");
      if (!window.google || !button) return;

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleCredential,
      });
      window.google.accounts.id.renderButton(button, {
        theme: "filled_black",
        size: "large",
        width: "320",
        shape: "rectangular",
      });
    };

    if (window.google) {
      initializeGoogleButton();
      return;
    }

    let script = document.getElementById("google-gsi-script") as HTMLScriptElement | null;
    const shouldAppendScript = !script;
    if (!script) {
      script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.id = "google-gsi-script";
      script.async = true;
      script.defer = true;
      script.onerror = () => setError("Google sign-in could not be loaded. Please try again.");
    }
    script.addEventListener("load", initializeGoogleButton, { once: true });
    if (shouldAppendScript) document.head.appendChild(script);

    return () => {
      script?.removeEventListener("load", initializeGoogleButton);
    };
  }, [clientId, handleCredential]);

  return (
    <div className="space-y-2">
      {clientId ? (
        <div id="google-signin-btn" className="flex w-full justify-center overflow-hidden rounded-lg" />
      ) : (
        <p className="text-center text-xs text-neutral-500">
          Google sign-in is unavailable until NEXT_PUBLIC_GOOGLE_CLIENT_ID is configured.
        </p>
      )}
      {loading && <p className="text-center text-xs text-neutral-400">Signing in with Google...</p>}
      {error && <p role="alert" className="text-center text-xs text-red-400">{error}</p>}
    </div>
  );
}
