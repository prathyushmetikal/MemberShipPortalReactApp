import { useState } from "react";

export default function SendMessage() {
  const [groupId, setGroupId] = useState(2);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [responseData, setResponseData] = useState(null);

//   const sendMessage = async () => {
//     try {
//       const res = await fetch(
//         "https://h5sh7wbxwk.execute-api.eu-north-1.amazonaws.com/Prod/api/DatabaseTest/send-group-message",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json"
//           },
//           body: JSON.stringify({
//             GroupId: groupId,
//             Subject: subject,
//             Body: body
//           })
//         }
//       );

//       const data = await res.json(); // ✅ Parse JSON
//       setResponseData(data);         // ✅ Store object
//     } catch (err) {
//       setResponseData(null);
//       alert("Error sending message");
//     }
//   };

const sendMessage = async () => {
  try {
    const res = await fetch(
      "https://h5sh7wbxwk.execute-api.eu-north-1.amazonaws.com/Prod/api/DatabaseTest/send-group-message",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          GroupId: Number(groupId),
          Subject: subject,
          Body: body
        })
      }
    );

    console.log("STATUS:", res.status);

    const text = await res.text();
    console.log("RAW RESPONSE:", text);

    const data = JSON.parse(text);
    console.log("PARSED:", data);

    setResponseData(data);

  } catch (err) {
    console.error("ERROR:", err);
    alert("Error sending message");
  }
};

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        fontFamily: "Arial"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Send Group Notification
      </h2>

      {/* Group ID */}
      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>
          Group ID
        </label>
        <input
          type="number"
          value={groupId}
          onChange={(e) => setGroupId(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      {/* Subject */}
      <div style={{ marginBottom: "15px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>
          Subject of Email
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      {/* Message */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", marginBottom: "5px" }}>
          Message
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows="5"
          style={{ width: "100%", padding: "8px", resize: "none" }}
        />
      </div>

      <button
        onClick={sendMessage}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        Send Notification
      </button>

      {/* Response Section */}
      {responseData && (
        <div style={{ marginTop: "20px" }}>
          <p>
            <strong>
              The notification has been sent to{" "}
              {responseData.recipients?.length} users.
            </strong>
          </p>

          <details style={{ cursor: "pointer" }}>
            <summary style={{ color: "#007bff" }}>
              View recipients
            </summary>

            <div style={{ marginTop: "10px" }}>
              {responseData.recipients?.map((user, index) => (
                <div key={index}>
                {index + 1}. {user.email}
             </div>
            ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
}
