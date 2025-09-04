'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDashboardStore } from '../stores/simple-dashboard-store';
import DashboardLayout from '../components/layout/DashboardLayout';
import WelcomeScreen from '../components/dashboard/WelcomeScreen';

export default function HomePage() {
  const { currentDashboard, dashboards, loadDashboard } = useDashboardStore();

  // Load the first available dashboard on mount or when dashboards change
  useEffect(() => {
    if (!currentDashboard && dashboards.length > 0) {
      loadDashboard(dashboards[0].id);
    }
  }, [dashboards.length]);

  // Ensure widgets are synced when dashboard changes
  useEffect(() => {
    if (currentDashboard && currentDashboard.widgets) {
      // Force sync widgets from current dashboard
      const store = useDashboardStore.getState();
      if (store.widgets.length !== currentDashboard.widgets.length) {
        store.loadDashboard(currentDashboard.id);
      }
    }
  }, [currentDashboard]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="h-screen w-full overflow-hidden"
    >
      {currentDashboard ? (
        <DashboardLayout />
      ) : (
        <WelcomeScreen />
      )}
    </motion.div>
  );
}
