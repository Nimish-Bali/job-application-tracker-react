import { useState } from "react";

function JobForm({ addJob }) {

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const handleSubmit = (e) => {
    e.preventDefault();

    const job = {
      company: company,
      role: role,
      status: status
    };

    addJob(job);

    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  return (
    <div>

      <h2 className="form-title">Add Job Application</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <br /><br />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <br /><br />

        <button type="submit">Add Job</button>


      </form>

    </div>
  );
}

export default JobForm;