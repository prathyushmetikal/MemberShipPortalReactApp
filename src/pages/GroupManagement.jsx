import { useState, useEffect, useRef } from "react";
import * as XLSX from "xlsx";

const GROUP_SVC_URL = import.meta.env.VITE_GROUP_SVC_URL || "";

function loadGroups() {
  try {
    return JSON.parse(localStorage.getItem("groups") || "[]");
  } catch {
    return [];
  }
}

export default function GroupManagement() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [previewRows, setPreviewRows] = useState([]);
  const [groups, setGroups] = useState([]);
  const fileRef = useRef(null);

  useEffect(() => {
    setGroups(loadGroups());
  }, []);

  const handleFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" });

      // Normalize fields: try to find email and name columns
      const normalized = rows.map((r) => {
        const keys = Object.keys(r);
        const emailKey = keys.find((k) => k.toLowerCase().includes("email")) || keys.find((k) => k.toLowerCase().includes("e-mail"));
        const nameKey = keys.find((k) => k.toLowerCase().includes("name")) || keys.find((k) => k.toLowerCase().includes("first")) || keys.find((k) => k.toLowerCase().includes("last"));

        return {
          raw: r,
          email: emailKey ? String(r[emailKey]).trim() : "",
          name: nameKey ? String(r[nameKey]).trim() : "",
        };
      });

      setPreviewRows(normalized);
    };

    reader.readAsArrayBuffer(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleFile(file);
  };

  const handleImport = async () => {
    if (!name) return alert("Please provide a group name");
    if (!previewRows.length) return alert("No members to import");

    const members = previewRows
      .filter((r) => r.email)
      .map((r) => ({ email: r.email, name: r.name }));

    if (!members.length) return alert("No valid member rows (no emails found)");

    const payload = {
      name,
      description,
      members,
    };

    console.debug("GroupManagement: importing group", { payload, usingApi: !!GROUP_SVC_URL });

    if (GROUP_SVC_URL) {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${GROUP_SVC_URL.replace(/\/$/,"")}/groups`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify(payload),
        });

        const body = await res.json().catch(() => null);
        console.debug("GroupManagement: API response", { status: res.status, body });

        if (!res.ok) {
          const msg = (body && body.message) || `API error ${res.status}`;
          throw new Error(msg);
        }

        // success — update local list view by fetching groups from API or using returned object
        if (body && body.group) {
          setGroups((prev) => [body.group, ...prev]);
        } else {
          // optimistic: add basic record
          setGroups((prev) => [ { id: Date.now().toString(), name, description, members }, ...prev ]);
        }

        setName("");
        setDescription("");
        setPreviewRows([]);
        if (fileRef.current) fileRef.current.value = null;

        alert("Group imported successfully (via API)");
        return;
      } catch (err) {
        console.error("GroupManagement: API import failed", err);
        // fallthrough to localStorage fallback
        if (!confirm("API import failed — fallback to localStorage?\n" + err.message)) return;
      }
    }

    // localStorage fallback
    const newGroup = {
      id: Date.now().toString(),
      name,
      description,
      members,
      createdAt: new Date().toISOString(),
      _localOnly: true,
    };

    const all = loadGroups();
    all.unshift(newGroup);
    localStorage.setItem("groups", JSON.stringify(all));
    setGroups(all);
    setName("");
    setDescription("");
    setPreviewRows([]);
    if (fileRef.current) fileRef.current.value = null;

    alert("Group imported to localStorage (fallback)");
  };

  const handleDeleteGroup = (id) => {
    if (!confirm("Delete group?")) return;
    const filtered = groups.filter((g) => g.id !== id);
    localStorage.setItem("groups", JSON.stringify(filtered));
    setGroups(filtered);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Group Management</h1>

      <div className="mb-6 p-4 bg-white rounded shadow">
        <label className="block mb-2">Group Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          placeholder="e.g. Volunteers"
        />

        <label className="block mb-2">Description (optional)</label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          placeholder="Short description"
        />

        <label className="block mb-2">Upload members (Excel or CSV)</label>
        <input
          ref={fileRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileChange}
          className="mb-3"
        />

        {previewRows.length > 0 && (
          <div className="mb-3">
            <h4 className="font-semibold mb-2">Preview ({previewRows.length} rows)</h4>
            <div className="max-h-48 overflow-auto border rounded">
              <table className="min-w-full text-left">
                <thead>
                  <tr>
                    <th className="px-2 py-1">#</th>
                    <th className="px-2 py-1">Email</th>
                    <th className="px-2 py-1">Name</th>
                  </tr>
                </thead>
                <tbody>
                  {previewRows.map((r, i) => (
                    <tr key={i} className={r.email ? "" : "bg-yellow-50"}>
                      <td className="px-2 py-1 align-top">{i + 1}</td>
                      <td className="px-2 py-1 align-top">{r.email || <em className="text-red-500">missing</em>}</td>
                      <td className="px-2 py-1 align-top">{r.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={handleImport}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Import Group
          </button>

          <button
            onClick={() => { setPreviewRows([]); if (fileRef.current) fileRef.current.value = null; }}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="p-4 bg-white rounded shadow">
        <h2 className="text-lg font-semibold mb-3">Existing Groups</h2>

        {groups.length === 0 && <p className="text-gray-500">No groups yet</p>}

        {groups.map((g) => (
          <div key={g.id} className="mb-3 border rounded p-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-bold">{g.name}</div>
                <div className="text-sm text-gray-600">{g.description}</div>
                <div className="text-xs text-gray-500">{g.members?.length || 0} members</div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const csv = g.members.map(m => `${m.email},${(m.name||"")}`).join('\n');
                    const blob = new Blob([csv], { type: 'text/csv' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${g.name.replace(/\s+/g,'_')}_members.csv`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
                >
                  Export
                </button>

                <button
                  onClick={() => handleDeleteGroup(g.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </div>

            {g.members && g.members.length > 0 && (
              <details className="mt-3">
                <summary className="cursor-pointer text-sm text-blue-600">Show members</summary>
                <ul className="mt-2 list-disc list-inside text-sm">
                  {g.members.map((m, idx) => (
                    <li key={idx}>{m.email}{m.name ? ` — ${m.name}` : ''}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
