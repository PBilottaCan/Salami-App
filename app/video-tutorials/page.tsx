import DashboardLayout from "@/components/DashboardLayout";
import { Video } from "lucide-react";

export default function VideoTutorialsPage() {
  return (
    <DashboardLayout>
      <div className="py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Video className="h-8 w-8 text-red-600" />
            <h1 className="text-3xl font-bold text-gray-900">Video Tutorials</h1>
          </div>
          <p className="text-gray-600">
            Learn from expert salami making tutorials
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-500">Video tutorials content coming soon...</p>
        </div>
      </div>
    </DashboardLayout>
  );
}

