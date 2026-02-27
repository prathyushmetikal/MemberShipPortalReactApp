import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {toast} from "react-toastify";

export default function CreateEvent() {
  const navigate = useNavigate();

  const [groupId, setGroupId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [maxCapacity, setMaxCapacity] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setGroupId("");
    setTitle("");
    setDescription("");
    setEventDate("");
    setMaxCapacity("");
    setCreatedBy("");
  };

  const createEvent = async () => {
    // ✅ Basic Validation
    if (!groupId || !title || !eventDate || !createdBy) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://jimi6t5lx8.execute-api.eu-north-1.amazonaws.com/Prod/events",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            groupId: Number(groupId),
            title,
            description,
            eventDate,
            maxCapacity: maxCapacity ? Number(maxCapacity) : null,
            createdBy: Number(createdBy),
          }),
        }
      );

      const data = await response.text();

      if (!response.ok) {
        toast.error("Error: " + data);
        return;
      }

      toast.success("Event Created Successfully 🎉");

      resetForm();

      // Optional: redirect after 2 seconds
      // setTimeout(() => {
      //   navigate("/dashboard");
      // }, 2000);

    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center pt-12 px-4">
      <div className="w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-xl p-10">

        {/* Header */}
        <div className="mb-8 border-b border-gray-200 pb-4">
          <h2 className="text-3xl font-bold text-gray-800">
            Create Event
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Fill in the details below to create a new event.
          </p>
        </div>

        {/* Form */}
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            createEvent();
          }}
        >

          {/* Row 1 */}
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Group ID *
              </label>
              <input
                type="number"
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Created By (User ID) *
              </label>
              <input
                type="number"
                value={createdBy}
                onChange={(e) => setCreatedBy(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>

          </div>

          {/* Title */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Title *
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>

          {/* Row 2 */}
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Event Date *
              </label>
              <input
                type="datetime-local"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-700">
                Max Capacity
              </label>
              <input
                type="number"
                value={maxCapacity}
                onChange={(e) => setMaxCapacity(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>

          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700">
              Description
            </label>
            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>

          {/* Button */}
          <div className="pt-6 text-right">
            <button
              type="submit"
              disabled={loading}
              className={`px-8 py-3 rounded-lg shadow-md transition duration-300 text-white
                ${loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
              {loading ? (
                <span className="flex items-center gap-2 justify-center">
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                  Creating...
                </span>
              ) : (
                "Create Event"
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}