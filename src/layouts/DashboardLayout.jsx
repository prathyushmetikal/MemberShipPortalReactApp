// import { useNavigate } from "react-router-dom";
// import { Outlet } from "react-router-dom";


// function DashboardLayout({ children }) {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   return (
    
//     <div style={{ display: "flex", minHeight: "100vh" }}>
      
//       {/* Sidebar */}
//       <div style={{
//         width: "220px",
//         background: "#1e293b",
//         color: "white",
//         padding: "20px"
//       }}>
//         <h3>Group Portal</h3>
//         <hr />
//         <p onClick={() => navigate("/dashboard")} style={{ cursor: "pointer" }}>
//           Dashboard
//         </p>
//         <p onClick={() => navigate("/admin")} style={{ cursor: "pointer" }}>
//           Admin Panel
//         </p>
//         <p onClick={() => navigate("/send")} style={{ cursor: "pointer" }}>
//           Send Message
//         </p>
//         <hr />
//         <p onClick={handleLogout} style={{ cursor: "pointer", color: "red" }}>
//           Logout
//         </p>
//       </div>

//       <div style={{ flex: 1, padding: "40px", background: "#f1f5f9" }}>
//   <Outlet />
// </div>

//       {/* Main Content */}
//       <div style={{ flex: 1, padding: "40px", background: "#f1f5f9" }}>
//         {children}
//       </div>
//     </div>
//   );
// }

// export default DashboardLayout;


import { useNavigate, Outlet } from "react-router-dom";

function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <div className="w-56 bg-blue-900 text-white p-6">
        <h3 className="text-xl font-bold mb-4">Group Portal</h3>
        <hr className="mb-4 border-blue-700" />

        <p
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer mb-2 hover:text-blue-300"
        >
          Dashboard
        </p>

        <p
          onClick={() => navigate("/admin")}
          className="cursor-pointer mb-2 hover:text-blue-300"
        >
          Admin Panel
        </p>

        <p
          onClick={() => navigate("/send")}
          className="cursor-pointer mb-2 hover:text-blue-300"
        >
          Send Message
        </p>

        <hr className="my-4 border-blue-700" />

        <p
          onClick={handleLogout}
          className="cursor-pointer text-red-400 hover:text-red-300"
        >
          Logout
        </p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex justify-center bg-blue-50 p-10">
        <div className="w-full max-w-5xl">
          <Outlet />
        </div>
      </div>

    </div>
  );
}

export default DashboardLayout;