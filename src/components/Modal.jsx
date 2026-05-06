import { useDispatch } from "react-redux";
import { useAppContext } from "../context/AppContext";
import { createProject } from "../features/projects/projectSlice";

export default function Modal() {
  // ✅ Hooks ALWAYS top pe
  const dispatch = useDispatch();
  const { modalOpen, closeModal, modalValues, setModalValues } = useAppContext();

  // ✅ Early return AFTER hooks
  if (!modalOpen) return null;

  const handleSave = async () => {
    // 🔥 validation
    if (!modalValues.name || !modalValues.client || !modalValues.product) {
      alert("Please fill required fields");
      return;
    }

    try {
      await dispatch(
        createProject({
          ...modalValues,
          hours: Number(modalValues.hours) || 0, // ✅ fix
        })
      );

      closeModal(); // ✅ close after success
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="modal" role="dialog" style={{ display: "flex" }}>
      <div className="panel">
        <h3>{modalValues.name ? "Edit Project" : "Add Project"}</h3>

        <div className="grid">
          <input
            placeholder="Project name *"
            value={modalValues.name}
            onChange={(e) =>
              setModalValues((prev) => ({
                ...prev,
                name: e.target.value.replace(/[0-9]/g, ""),
              }))
            }
          />

          <input
            placeholder="Client *"
            value={modalValues.client}
            onChange={(e) =>
              setModalValues((prev) => ({
                ...prev,
                client: e.target.value.replace(/[0-9]/g, ""),
              }))
            }
          />

          <input
            placeholder="Product line *"
            value={modalValues.product}
            onChange={(e) =>
              setModalValues((prev) => ({
                ...prev,
                product: e.target.value.replace(/[0-9]/g, ""),
              }))
            }
          />

          <input
            placeholder="Job type"
            value={modalValues.jobType}
            onChange={(e) =>
              setModalValues((prev) => ({
                ...prev,
                jobType: e.target.value,
              }))
            }
          />

          <input
            type="number"
            placeholder="Total hours"
            value={modalValues.hours}
            onChange={(e) =>
              setModalValues((prev) => ({
                ...prev,
                hours: e.target.value,
              }))
            }
          />

          <input
            placeholder="Web Version"
            value={modalValues.web}
            onChange={(e) =>
              setModalValues((prev) => ({
                ...prev,
                web: e.target.value,
              }))
            }
          />

          <select
            value={modalValues.status}
            onChange={(e) =>
              setModalValues((prev) => ({
                ...prev,
                status: e.target.value,
              }))
            }
          >
            <option>Delivered</option>
            <option>In Progress</option>
            <option>Pending Approval</option>
            <option>Blocked</option>
          </select>

          <select
            value={modalValues.timesheet}
            onChange={(e) =>
              setModalValues((prev) => ({
                ...prev,
                timesheet: e.target.value,
              }))
            }
          >
            <option>Delivered</option>
            <option>—</option>
            <option>Pending</option>
          </select>
        </div>

        <div className="actions">
          <button className="ribbon-btn" onClick={closeModal}>
            Cancel
          </button>

          <button className="ribbon-btn active" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}