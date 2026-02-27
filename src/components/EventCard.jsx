export default function EventCard({ event }) {
  const categoryColors = {
    Match: "border-l-4 border-red-500",
    Practice: "border-l-4 border-blue-500",
    Meeting: "border-l-4 border-purple-500",
    Tournament: "border-l-4 border-green-500",
    Social: "border-l-4 border-yellow-500",
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-md p-5 ${categoryColors[event.type]}`}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold px-3 py-1 bg-gray-100 rounded-full">
          {event.type}
        </span>
        <span className="text-sm text-gray-500">{event.team}</span>
      </div>

      <h3 className="text-lg font-bold mb-2">{event.title}</h3>

      <p className="text-gray-600 text-sm mb-4">
        {event.description}
      </p>

      <div className="text-sm text-gray-500 space-y-1">
        <div>📅 {event.date}</div>
        <div>⏰ {event.time}</div>
        <div>📍 {event.location}</div>
        <div>👥 {event.attending}</div>
      </div>
    </div>
  );
}