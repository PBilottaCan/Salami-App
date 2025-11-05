import DashboardLayout from "@/components/DashboardLayout";
import { Users } from "lucide-react";

export default function ButchersPage() {
  return (
    <DashboardLayout>
      <div className="py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="h-8 w-8 text-red-600" />
            <h1 className="text-3xl font-bold text-gray-900">Butchers</h1>
          </div>
          <p className="text-gray-600">
            Manage your butcher network and contacts
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500">Butchers content coming soon...</p>
        </div>
      </div>
    </DashboardLayout>
  );
}

