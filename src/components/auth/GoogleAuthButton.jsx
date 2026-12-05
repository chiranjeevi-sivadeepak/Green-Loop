"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
export default function GoogleAuthButton({ role }) {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    const handleCredential = useCallback(async (response) => {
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
        }
        catch (authError) {
            setError(authError instanceof Error ? authError.message : "Google sign-in failed");
        }
        finally {
            setLoading(false);
        }
    }, [role, router]);
    useEffect(() => {
        if (!clientId)
            return;
        const initializeGoogleButton = () => {
            const button = document.getElementById("google-signin-btn");
            if (!window.google || !button)
                return;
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
        let script = document.getElementById("google-gsi-script");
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
        if (shouldAppendScript)
            document.head.appendChild(script);
        return () => {
            script?.removeEventListener("load", initializeGoogleButton);
        };
    }, [clientId, handleCredential]);
    return (_jsxs("div", { className: "space-y-2", children: [clientId ? (_jsx("div", { id: "google-signin-btn", className: "flex w-full justify-center overflow-hidden rounded-lg" })) : (_jsx("p", { className: "text-center text-xs text-neutral-500", children: "Google sign-in is unavailable until NEXT_PUBLIC_GOOGLE_CLIENT_ID is configured." })), loading && _jsx("p", { className: "text-center text-xs text-neutral-400", children: "Signing in with Google..." }), error && _jsx("p", { role: "alert", className: "text-center text-xs text-red-400", children: error })] }));
}
