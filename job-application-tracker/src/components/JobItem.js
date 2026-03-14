function JobItem({ job, index, deleteJob, updateStatus }) {

    let statusColor;

    if (job.status === "Applied") {
        statusColor = "blue";
    }
    else if (job.status === "Interview") {
        statusColor = "orange";
    }
    else if (job.status === "Offer") {
        statusColor = "green";
    }
    else {
        statusColor = "red";
    }

    return (
        <div
            className="job-card"
            style={{
                border: "1px solid #ccc",
                padding: "15px",
                margin: "10px 0",
                borderRadius: "8px",
                backgroundColor: "#f9f9f9"
            }}
        >

            <h3>{job.company}</h3>

            <p>Role: {job.role}</p>

            <p>
                Status:
                <span style={{ color: statusColor, fontWeight: "bold", marginLeft: "5px" }}>
                    {job.status}
                </span>
            </p>

            <p>
                Change Status:{" "}
                <select
                    value={job.status}
                    onChange={(e) => updateStatus(index, e.target.value)}
                >
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Offer</option>
                    <option>Rejected</option>
                </select>
            </p>

            <button
                className="delete-btn"
                onClick={() => deleteJob(index)}
                style={{
                    backgroundColor: "#ff4d4d",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    cursor: "pointer"
                }}
            >
                Delete
            </button>

        </div>
    );
}

export default JobItem;