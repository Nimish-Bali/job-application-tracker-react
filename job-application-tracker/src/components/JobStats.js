function JobStats({ jobs }) {

  const totalJobs = jobs.length;

  const appliedJobs = jobs.filter(job => job.status === "Applied").length;
  const interviewJobs = jobs.filter(job => job.status === "Interview").length;
  const offerJobs = jobs.filter(job => job.status === "Offer").length;
  const rejectedJobs = jobs.filter(job => job.status === "Rejected").length;

  return (
    <div className="stats-container">

      <div className="stats-card">
        <h3>Total Jobs</h3>
        <p>{totalJobs}</p>
      </div>

      <div className="stats-card applied">
        <h3>Applied</h3>
        <p>{appliedJobs}</p>
      </div>

      <div className="stats-card interview">
        <h3>Interview</h3>
        <p>{interviewJobs}</p>
      </div>

      <div className="stats-card offer">
        <h3>Offer</h3>
        <p>{offerJobs}</p>
      </div>

      <div className="stats-card rejected">
        <h3>Rejected</h3>
        <p>{rejectedJobs}</p>
      </div>

    </div>
  );
}

export default JobStats;