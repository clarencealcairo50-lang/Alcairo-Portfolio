import Link from "next/link";

export default function Resume() {
  return (
    <div className="fade-in">
      <h1 className="page-title">Resume / CV</h1>

      <div className="card">
        <h2>Career Objective</h2>

        <p>
          To secure opportunities that will allow me to apply
          and enhance my knowledge in Information Technology,
          particularly in software development and networking,
          while contributing positively to organizational goals
          and continuously growing as a technology professional.
        </p>
      </div>

      <div className="card">
        <h2>Personal Information</h2>

        <p>
          <strong>Name:</strong> Alcairo, John Clarence M.
        </p>

        <p>
          <strong>Email:</strong> clarencealcairo50@gmail.com
        </p>

        <p>
          <strong>Phone:</strong> 09982329020
        </p>

        <p>
          <strong>Address:</strong> Brgy. Lumingon, Tiaong, Quezon
        </p>
      </div>

      <div className="card">
        <h2>Online Profiles</h2>

        <p>
          <strong>GitHub:</strong>
        </p>

        <Link
          href="https://github.com/clarencealcairo50-lang"
          target="_blank"
          className="btn"
        >
          Visit GitHub
        </Link>
      </div>

      <div className="card">
        <h2>Download Resume</h2>

        <p>
          Upload your PDF resume inside:
        </p>

        <p>
          <strong>/public/resume/resume.pdf</strong>
        </p>

        <br />

        <Link
          href="/resume/resume.pdf"
          target="_blank"
          className="btn"
        >
          View Resume PDF
        </Link>
      </div>
    </div>
  );
}