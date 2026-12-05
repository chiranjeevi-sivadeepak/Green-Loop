"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import React, { createContext, useContext, useState, useEffect } from "react";
const AppContext = createContext(undefined);
export function AppProvider({ children }) {
    const [walletBalance, setWalletBalance] = useState(2450);
    const [carbonOffset, setCarbonOffset] = useState(48.5);
    const [pickups, setPickups] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [marketplaceItems, setMarketplaceItems] = useState([]);
    const [userId, setUserId] = useState(null);
    // Fetch initial data from Backend
    useEffect(() => {
        const userStr = localStorage.getItem("greenloop-user");
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                const resolvedUserId = user._id || user.id || null;
                setUserId(resolvedUserId);
                if (resolvedUserId) {
                    // Fetch User Wallet
                    fetch(`/api/user/wallet?userId=${resolvedUserId}`)
                        .then(res => res.json())
                        .then(data => {
                        if (data.success) {
                            setWalletBalance(data.walletBalance);
                            setCarbonOffset(data.carbonOffset);
                        }
                    })
                        .catch(err => console.error("Wallet fetch failed:", err));
                }
            }
            catch (e) {
                console.error(e);
            }
        }
        // Fetch Marketplace
        fetch("/api/marketplace")
            .then(res => res.json())
            .then(data => {
            if (data.success)
                setMarketplaceItems(data.data.map((d) => ({ ...d, id: d._id })));
        });
        // Fetch Pickups
        fetch("/api/pickups")
            .then(res => res.json())
            .then(data => {
            if (data.success)
                setPickups(data.data.map((d) => ({ ...d, id: d._id })));
        });
        // Fetch Notifications
        fetch("/api/notifications")
            .then(res => res.json())
            .then(data => {
            if (data.success)
                setNotifications(data.data.map((d) => ({ ...d, id: d._id })));
        });
    }, []);
    const addPickup = async (pickup) => {
        const res = await fetch("/api/pickups", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...pickup, status: "Confirmed" }),
        });
        const data = await res.json();
        if (data.success) {
            setPickups(prev => [{ ...data.data, id: data.data._id }, ...prev]);
        }
    };
    const removePickup = async (id) => {
        const res = await fetch(`/api/pickups/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (data.success) {
            const deletedPickup = data.data;
            if (deletedPickup.marketplaceItemId) {
                await updateMarketplaceItemStatus(deletedPickup.marketplaceItemId, "Available");
            }
            // Refund
            await updateWallet(25);
            await addNotification("Pickup Cancelled", "Your logistics appointment was cancelled and 25 GC was refunded to your wallet.");
            setPickups(prev => prev.filter(p => p.id !== id && p._id !== id));
        }
    };
    const addMarketplaceItem = async (item) => {
        const res = await fetch("/api/marketplace", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...item, status: "Available" }),
        });
        const data = await res.json();
        if (data.success) {
            setMarketplaceItems(prev => [{ ...data.data, id: data.data._id }, ...prev]);
        }
    };
    const updateMarketplaceItemStatus = async (id, status) => {
        const res = await fetch(`/api/marketplace/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status }),
        });
        const data = await res.json();
        if (data.success) {
            setMarketplaceItems(prev => prev.map(item => (item.id === id || item._id === id) ? { ...item, status } : item));
        }
    };
    const removeMarketplaceItem = async (id) => {
        const res = await fetch(`/api/marketplace/${id}`, { method: "DELETE" });
        if (res.ok) {
            setMarketplaceItems(prev => prev.filter(item => item.id !== id && item._id !== id));
        }
    };
    const updateWallet = async (amount) => {
        setWalletBalance(prev => Math.max(0, prev + amount));
        if (!userId)
            return;
        const res = await fetch("/api/user/wallet", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, amount }),
        });
        const data = await res.json();
        if (data.success)
            setWalletBalance(data.walletBalance);
    };
    const addOffset = async (amount) => {
        setCarbonOffset(prev => Math.max(0, prev + amount));
        if (!userId)
            return;
        const res = await fetch("/api/user/wallet", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, offsetAmount: amount }),
        });
        const data = await res.json();
        if (data.success)
            setCarbonOffset(data.carbonOffset);
    };
    const addNotification = async (title, message) => {
        const res = await fetch("/api/notifications", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, message, read: false }),
        });
        const data = await res.json();
        if (data.success) {
            setNotifications(prev => [{ ...data.data, id: data.data._id }, ...prev]);
        }
    };
    const markNotificationsRead = async () => {
        const res = await fetch("/api/notifications/read", { method: "PATCH" });
        if (res.ok) {
            setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        }
    };
    return (_jsx(AppContext.Provider, { value: {
            walletBalance,
            carbonOffset,
            pickups,
            marketplaceItems,
            notifications,
            addPickup,
            removePickup,
            addMarketplaceItem,
            updateMarketplaceItemStatus,
            removeMarketplaceItem,
            updateWallet,
            addOffset,
            addNotification,
            markNotificationsRead
        }, children: children }));
}
export function useAppStore() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error("useAppStore must be used within an AppProvider");
    }
    return context;
}
