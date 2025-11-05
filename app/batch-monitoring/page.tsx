import DashboardLayout from "@/components/DashboardLayout";
import { Activity } from "lucide-react";

export default function BatchMonitoringPage() {
  return (
    <DashboardLayout>
      <div className="py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="h-8 w-8 text-red-600" />
            <h1 className="text-3xl font-bold text-gray-900">Current Batch Monitoring</h1>
          </div>
          <p className="text-gray-600">
            Monitor your salami batches in real-time
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500">Batch monitoring content coming soon...</p>
        </div>
      </div>
    </DashboardLayout>
  );
}

