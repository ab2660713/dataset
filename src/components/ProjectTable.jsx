import { useSelector, useDispatch } from "react-redux";
import { deleteProject } from "../features/projects/projectSlice";

export default function ProjectTable() {
  const dispatch = useDispatch();

  // 🔥 Redux se data lo
  const { projects } = useSelector((state) => state.projects);

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Project Name</th>
            <th>Client</th>
            <th>Product Line</th>
            <th>Job Type</th>
            <th>Total Hours</th>
            <th>WEB</th>
            <th>Status</th>
            <th>Timesheet</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {projects.length === 0 ? (
            <tr>
              <td colSpan="10" style={{ textAlign: "center" }}>
                No Projects Found
              </td>
            </tr>
          ) : (
            projects.map((project, index) => (
              <tr key={project._id}>
                <td>{index + 1}</td>
                <td>{project.name}</td>
                <td>{project.client}</td>
                <td>{project.product}</td>
                <td>{project.jobType}</td>
                <td>{project.hours || "—"}</td>
                <td>{project.web}</td>
                <td>{project.status}</td>
                <td>{project.timesheet}</td>

                <td>
                  <button
                    onClick={() => alert("Edit coming soon")}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => dispatch(deleteProject(project._id))}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}