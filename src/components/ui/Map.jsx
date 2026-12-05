"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
// Fix Leaflet's default icon path issues in Next.js
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});
const customHubIcon = new L.Icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});
const customUserIcon = new L.Icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});
function MapUpdater({ center }) {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, map.getZoom(), { animate: true, duration: 1.5 });
    }, [center, map]);
    return null;
}
export default function Map({ userLocation, hubLocation, routeGeoJSON, extraMarkers }) {
    const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
    if (!apiKey) {
        return _jsx("div", { className: "flex h-full w-full items-center justify-center bg-neutral-900 text-xs text-neutral-500", children: "Map service is not configured." });
    }
    // Convert GeoJSON coords (lon, lat) to Leaflet format (lat, lon)
    const getPolylinePositions = () => {
        if (!routeGeoJSON)
            return [];
        if (routeGeoJSON.type === "LineString") {
            return routeGeoJSON.coordinates.map((coord) => [coord[1], coord[0]]);
        }
        // If it's a FeatureCollection or something else, adapt accordingly
        if (routeGeoJSON.type === "FeatureCollection" && routeGeoJSON.features.length > 0) {
            const feature = routeGeoJSON.features[0];
            if (feature.geometry && feature.geometry.type === "LineString") {
                return feature.geometry.coordinates.map((coord) => [coord[1], coord[0]]);
            }
            else if (feature.geometry && feature.geometry.type === "MultiLineString") {
                // flatten multi-line string for simple rendering
                const coords = [];
                feature.geometry.coordinates.forEach((line) => {
                    line.forEach((coord) => {
                        coords.push([coord[1], coord[0]]);
                    });
                });
                return coords;
            }
        }
        return [];
    };
    const center = userLocation || hubLocation;
    return (_jsxs(MapContainer, { center: center, zoom: 13, style: { height: "100%", width: "100%" }, className: "z-0", children: [_jsx(MapUpdater, { center: center }), _jsx(TileLayer, { url: `https://maps.geoapify.com/v1/tile/carto/{z}/{x}/{y}.png?apiKey=${apiKey}`, attribution: '\u00A9 <a href="https://www.geoapify.com/">Geoapify</a> | \u00A9 <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }), _jsx(Marker, { position: hubLocation, icon: customHubIcon, children: _jsx(Popup, { children: "Collector Hub" }) }), userLocation && (_jsx(Marker, { position: userLocation, icon: customUserIcon, children: _jsx(Popup, { children: "Pickup Location" }) })), extraMarkers && extraMarkers.map(m => (_jsx(Marker, { position: m.position, icon: customHubIcon, children: _jsx(Popup, { children: m.title }) }, m.id))), routeGeoJSON && (_jsx(Polyline, { positions: getPolylinePositions(), color: "#22c55e", weight: 4, opacity: 0.7 }))] }));
}
