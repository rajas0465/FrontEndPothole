// components/AdminMapView.web.tsx
import React, { useEffect, useState, useContext } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import axios from "axios";
import { AuthContext } from "../contexts/AuthContext";
import { BASE_URL } from "../app/config";

type LocationData = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  radius: number;
};

type AlertData = {
  alert_id: number;
  latitude: number;
  longitude: number;
  description: string;
  severity_level: string;
};

export default function AdminMapViewWeb() {
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [adminAlerts, setAdminAlerts] = useState<AlertData[]>([]);
  const [loading, setLoading] = useState(true);
  const authContext = useContext(AuthContext);

  const { user } = authContext || {};

  useEffect(() => {
    if (!user || !user.userId) return;

    const fetchData = async () => {
      try {
        const locationResponse = await axios.get<LocationData>(
          `${BASE_URL}/user/${user.userId}/location`
        );
        setLocationData(locationResponse.data);

        const alertsResponse = await axios.get<{ alerts: AlertData[] }>(
          `${BASE_URL}/admin-alerts-get-locations`,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );
        setAdminAlerts(alertsResponse.data.alerts || []);
      } catch (err) {
        console.error("Failed to load web map data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00C4FF" />
        <Text style={styles.loadingText}>Loading Map Data...</Text>
      </View>
    );
  }

  if (!locationData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>❌ No location data available</Text>
      </View>
    );
  }

  const { latitude, longitude, name } = locationData;

  // Build Google Maps Embed URL
  const mapUrl = `https://www.google.com/maps/embed/v1/view?key=AIzaSyCA4Jh996egBXiHl_LORqCw1fCtO5U6zs0&center=${latitude},${longitude}&zoom=13&maptype=roadmap`;

  return (
    <View style={styles.container}>
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0, borderRadius: 10 }}
        allowFullScreen
        loading="lazy"
      ></iframe>

      <View style={styles.overlay}>
        <Text style={styles.overlayTitle}>{name}</Text>
        <Text style={styles.overlaySub}>Admin Monitoring Zone</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F172A" },
  loadingContainer: {
    flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0F172A",
  },
  loadingText: { color: "#fff", marginTop: 10 },
  errorContainer: {
    flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0F172A",
  },
  errorText: { color: "#f87171", fontSize: 16 },
  overlay: {
    position: "absolute", top: 20, left: 20,
    backgroundColor: "rgba(0,0,0,0.5)", padding: 10, borderRadius: 8,
  },
  overlayTitle: { color: "#00C4FF", fontSize: 18, fontWeight: "bold" },
  overlaySub: { color: "#fff", fontSize: 14 },
});
