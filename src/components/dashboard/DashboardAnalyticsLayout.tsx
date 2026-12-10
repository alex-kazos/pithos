import { Outlet, useOutletContext } from 'react-router-dom';
import type { DashboardOutletContext } from './DashboardShell';

/** Shared layout route for Recommendations/Forecast/Products - kept out of Overview per the redesign plan. */
export function DashboardAnalyticsLayout() {
  // A nested <Outlet> doesn't automatically forward the parent's outlet
  // context - it must be re-passed explicitly or child routes see undefined.
  const outletContext = useOutletContext<DashboardOutletContext>();

  return <Outlet context={outletContext} />;
}
