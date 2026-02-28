import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

      <div className="space-y-3">
        <button
          onClick={() => navigate('/admin/groups')}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Manage Groups
        </button>

        <p className="text-gray-600">Admin-only controls here</p>
      </div>
    </div>
  );
}