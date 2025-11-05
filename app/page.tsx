import DashboardLayout from "@/components/DashboardLayout";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to Salami App
          </h1>
          <p className="text-gray-600">
            Your complete salami production management dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Recipes</h3>
            <p className="text-gray-600 text-sm mb-4">
              Manage and explore your salami recipes
            </p>
            <a
              href="/recipes"
              className="text-red-600 hover:text-red-700 font-medium text-sm"
            >
              View Recipes →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Batch Monitoring</h3>
            <p className="text-gray-600 text-sm mb-4">
              Track your current salami batches in real-time
            </p>
            <a
              href="/batch-monitoring"
              className="text-red-600 hover:text-red-700 font-medium text-sm"
            >
              Monitor Batches →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Butchers</h3>
            <p className="text-gray-600 text-sm mb-4">
              Manage your butcher network and contacts
            </p>
            <a
              href="/butchers"
              className="text-red-600 hover:text-red-700 font-medium text-sm"
            >
              View Butchers →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Video Tutorials</h3>
            <p className="text-gray-600 text-sm mb-4">
              Learn from expert salami making tutorials
            </p>
            <a
              href="/video-tutorials"
              className="text-red-600 hover:text-red-700 font-medium text-sm"
            >
              Watch Videos →
            </a>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
