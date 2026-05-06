import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useSelector } from "react-redux";

export default function DailyTable() {
  // ✅ Context (daily data ke liye)
  const {
    activeMonth,
    setMonth,
    daily,
    dailySummary,
    addDailyEntry,
    updateDailyEntry,
    deleteDailyEntry,
  } = useAppContext();

  // ✅ Redux (projects ke liye)
  const { projects } = useSelector((state) => state.projects);

  const [form, setForm] = useState({
    date: "",
    day: "",
    client: "",
    project: "",
    jobType: "",
    b: "",
    nb: "",
  });

  const [editIndex, setEditIndex] = useState(-1);
  const [error, setError] = useState("");

  const rows = daily[activeMonth] || [];

  // ✅ project select → auto fill client + jobType
  const updateProjectSelection = (projectName) => {
    const selected = projects.find(
      (item) =>
        item.name?.toLowerCase() === projectName.toLowerCase()
    );

    setForm((prev) => ({
      ...prev,
      project: projectName,
      client: selected ? selected.client : "",
      jobType: selected ? selected.jobType : "",
    }));
  };

  const handleSubmit = () => {
    if (!form.date || !form.project) {
      setError("Please choose a date and project before saving.");
      return;
    }

    const entry = {
      ...form,
      day:
        form.day.trim() ||
        new Date(form.date).toLocaleString("en-US", {
          weekday: "long",
        }),
    };

    const success =
      editIndex >= 0
        ? updateDailyEntry(activeMonth, editIndex, entry)
        : addDailyEntry(entry);

    if (!success) return;

    setForm({
      date: "",
      day: "",
      client: "",
      project: "",
      jobType: "",
      b: "",
      nb: "",
    });

    setEditIndex(-1);
    setError("");
  };

  const handleEdit = (index) => {
    const row = rows[index];
    if (!row) return;

    setForm({
      date: row.date,
      day: row.day,
      client: row.client,
      project: row.project,
      jobType: row.jobType,
      b: row.b,
      nb: row.nb,
    });

    setEditIndex(index);
    setError("");
  };

  const handleDelete = (index) => {
    deleteDailyEntry(activeMonth, index);

    if (editIndex === index) {
      setForm({
        date: "",
        day: "",
        client: "",
        project: "",
        jobType: "",
        b: "",
        nb: "",
      });
      setEditIndex(-1);
      setError("");
    }
  };

  const handleCancelEdit = () => {
    setForm({
      date: "",
      day: "",
      client: "",
      project: "",
      jobType: "",
      b: "",
      nb: "",
    });
    setEditIndex(-1);
    setError("");
  };

  return (
    <>
      {/* 🔹 Month Filter */}
      <div className="month-filter">
        {Object.keys(daily).map((month) => (
          <button
            key={month}
            className={`month-btn ${
              activeMonth === month ? "active" : ""
            }`}
            onClick={() => setMonth(month)}
          >
            {month}
          </button>
        ))}
      </div>

      {/* 🔹 Entry Form */}
      <div className="daily-entry-row">
        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, date: e.target.value }))
          }
        />

        <input
          type="text"
          placeholder="Day"
          value={form.day}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, day: e.target.value }))
          }
        />

        {/* 🔥 Project Dropdown FIXED */}
        <select
          value={form.project}
          onChange={(e) => updateProjectSelection(e.target.value)}
        >
          <option value="">Select project...</option>

          {projects.length === 0 ? (
            <option disabled>Loading...</option>
          ) : (
            projects.map((project) => (
              <option key={project._id} value={project.name}>
                {project.name}
              </option>
            ))
          )}
        </select>

        <input
          placeholder="Client"
          value={form.client}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, client: e.target.value }))
          }
        />

        <input
          placeholder="Job Type"
          value={form.jobType}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              jobType: e.target.value,
            }))
          }
        />

        {/* 🔥 Billable */}
        <input
          type="number"
          placeholder="Billable"
          value={form.b}
          onChange={(e) => {
            const val = e.target.value;
            const billable = parseFloat(val);

            if (!isNaN(billable)) {
              const nb = Math.max(0, 8.5 - billable).toFixed(1);
              setForm((prev) => ({
                ...prev,
                b: val,
                nb,
              }));
            } else {
              setForm((prev) => ({ ...prev, b: val }));
            }
          }}
        />

        <input
          type="number"
          placeholder="Non-Billable"
          value={form.nb}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, nb: e.target.value }))
          }
        />

<button type="button" onClick={handleSubmit}>
  {editIndex >= 0 ? "Update" : "Add"}
</button>

        {editIndex >= 0 && (
          <button onClick={handleCancelEdit}>Cancel</button>
        )}
      </div>

      {/* 🔴 Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* 🔹 Table */}
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Date</th>
            <th>Day</th>
            <th>Client</th>
            <th>Project</th>
            <th>Job Type</th>
            <th>Billable</th>
            <th>Non-Billable</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => {
            const total =
              (Number(row.b) || 0) + (Number(row.nb) || 0);

            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{row.date}</td>
                <td>{row.day}</td>
                <td>{row.client}</td>
                <td>{row.project}</td>
                <td>{row.jobType}</td>
                <td>{row.b}</td>
                <td>{row.nb}</td>
                <td>{total}</td>

                <td>
                  <button onClick={() => handleEdit(index)}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(index)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}