// import { useState } from "react";
// import EventCard from "../components/EventCard";

// export default function EventsDashboard() {
//   const [filter, setFilter] = useState("All");
//   const [search, setSearch] = useState("");

//   const events = [
//     {
//       id: 1,
//       type: "Match",
//       team: "Hockey A-Team",
//       title: "Hockey League Match vs Thunderbolts",
//       description: "Regular season match. Arrive 45 mins early.",
//       date: "Sun, Feb 22, 2026",
//       time: "14:00",
//       location: "City Ice Arena",
//       attending: "16 / 20 attending",
//     },
//     {
//       id: 2,
//       type: "Practice",
//       team: "Hockey A-Team",
//       title: "Weekend Practice Session",
//       description: "Focus on power plays and penalty kill formations.",
//       date: "Mon, Feb 23, 2026",
//       time: "09:00",
//       location: "Community Ice Center",
//       attending: "12 / 25 attending",
//     },
//     {
//       id: 3,
//       type: "Meeting",
//       team: "Hockey A-Team",
//       title: "Team Strategy Meeting",
//       description: "Review footage and discuss strategy.",
//       date: "Wed, Feb 25, 2026",
//       time: "19:00",
//       location: "Sports Club Lounge",
//       attending: "8 attending",
//     },
//   ];

//   const filteredEvents = events.filter((event) => {
//     const matchesFilter = filter === "All" || event.type === filter;
//     const matchesSearch =
//       event.title.toLowerCase().includes(search.toLowerCase());
//     return matchesFilter && matchesSearch;
//   });

//   const categories = ["All", "Match", "Practice", "Meeting", "Social", "Tournament"];

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <div className="flex justify-between items-center mb-6">
//         <div>
//           <p className="text-green-600 uppercase text-sm font-semibold">
//             Upcoming Events
//           </p>
//           <h1 className="text-3xl font-bold">What's happening next</h1>
//           <p className="text-gray-500 mt-2">
//             Browse upcoming events and stay in the loop.
//           </p>
//         </div>

//         <button className="bg-green-600 text-white px-5 py-2 rounded-lg shadow hover:bg-green-700">
//           + Create Event
//         </button>
//       </div>

//       {/* Search */}
//       <input
//         type="text"
//         placeholder="Search events..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="w-full md:w-1/3 p-3 border rounded-lg mb-4"
//       />

//       {/* Filter Buttons */}
//       <div className="flex flex-wrap gap-3 mb-6">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setFilter(cat)}
//             className={`px-4 py-1 rounded-full text-sm ${
//               filter === cat
//                 ? "bg-green-600 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Event Grid */}
//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredEvents.map((event) => (
//           <EventCard key={event.id} event={event} />
//         ))}
//       </div>
//     </div>
//   );
// }

//
// import { useState, useEffect } from "react";
// import EventCard from "../components/EventCard";

// export default function EventsDashboard() {
//   const [filter, setFilter] = useState("All");
//   const [search, setSearch] = useState("");
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   const fetchEvents = async () => {
//     try {
//       const res = await fetch(
//         "https://your-api-url/Prod/api/events"
//       );

//       const data = await res.json();
//       setEvents(data);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setLoading(false);
//     }
//   };

//   const filteredEvents = events.filter((event) => {
//     const matchesFilter = filter === "All" || event.type === filter;
//     const matchesSearch =
//       event.title.toLowerCase().includes(search.toLowerCase());
//     return matchesFilter && matchesSearch;
//   });

//   const categories = ["All", "Match", "Practice", "Meeting"];

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <div className="flex justify-between items-center mb-6">
//         <div>
//           <p className="text-green-600 uppercase text-sm font-semibold">
//             Upcoming Events
//           </p>
//           <h1 className="text-3xl font-bold">What's happening next</h1>
//         </div>

//         <button
//           onClick={() => window.location.href = "/create-event"}
//           className="bg-green-600 text-white px-5 py-2 rounded-lg shadow"
//         >
//           + Create Event
//         </button>
//       </div>

//       {loading && <p>Loading events...</p>}

//       <input
//         type="text"
//         placeholder="Search events..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="w-full md:w-1/3 p-3 border rounded-lg mb-4"
//       />

//       <div className="flex flex-wrap gap-3 mb-6">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => setFilter(cat)}
//             className={`px-4 py-1 rounded-full text-sm ${
//               filter === cat
//                 ? "bg-green-600 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredEvents.map((event) => (
//           <EventCard key={event.eventId} event={event} />
//         ))}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import EventCard from "../components/EventCard";

export default function EventsDashboard() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await fetch("https://your-api-url/Prod/api/events");
      const data = await res.json();
      setEvents(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const filteredEvents = events.filter((event) => {
    const matchesFilter = filter === "All" || event.type === filter;
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = ["All", "Match", "Practice", "Meeting"];

  return (
    <div className="min-h-screen bg-blue-50 flex justify-center">
      <div className="w-full max-w-6xl px-6 py-12">

        {/* Header Section */}
        <div className="text-center mb-10">
          <p className="text-blue-600 uppercase text-sm font-semibold tracking-wider">
            Upcoming Events
          </p>
          <h1 className="text-4xl font-bold text-blue-900 mt-2">
            What's happening next
          </h1>
        </div>

        {/* Create Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => (window.location.href = "/create-event")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg transition duration-300"
          >
            + Create Event
          </button>
        </div>
        

        {/* Search Bar */}
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/2 p-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
          />
        </div>

        {/* Filters */}
        <div className="flex justify-center flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition duration-300 ${
                filter === cat
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-blue-600 font-medium">
            Loading events...
          </p>
        )}

        {/* Event Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <EventCard key={event.eventId} event={event} />
          ))}
        </div>

      </div>
    </div>
  );
}