import { useState, useEffect } from "react";
import "./App.css";
import JobForm from "./components/JobForm";
import JobItem from "./components/JobItem";
import JobStats from "./components/JobStats";

function App() {

  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const addJob = (job) => {
    setJobs((prevJobs) => [...prevJobs, job]);
  };

  const deleteJob = (indexToDelete) => {
    setJobs((prevJobs) =>
      prevJobs.filter((job, index) => index !== indexToDelete)
    );
  };
  const updateStatus = (index, newStatus) => {
    setJobs((prevJobs) =>
      prevJobs.map((job, i) =>
        i === index ? { ...job, status: newStatus } : job
      )
    );

  };
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const filteredJobs = jobs.filter((job) => {

    const matchesSearch =
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;

  });
  return (
    <div className="container">

      <div className="header">
        <h1>Job Application Tracker</h1>
        <p>Track your job applications easily</p>
      </div>

      <JobForm addJob={addJob} />
      <JobStats jobs={jobs} />

      <div className="search-filter">

        <input
          type="text"
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
        <button onClick={() => setJobs([...jobs].reverse())}>
          Sort Newest First
        </button>
      </div>

      <h2>Job Applications</h2>

      {filteredJobs.map((job, index) => (
        <JobItem
          key={index}
          job={job}
          index={index}
          deleteJob={deleteJob}
          updateStatus={updateStatus}
        />
      ))}

    </div>
  );
}

export default App;