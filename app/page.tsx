import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="fade-in">
      <h1 className="page-title">Welcome to My Portfolio</h1>

      <div className="card" style={{ textAlign: "center" }}>
        <Image
          src="/profile/profile.jpg"
          alt="Profile Picture"
          width={250}
          height={250}
          className="profile-image"
        />

        <h2 style={{ marginTop: "20px" }}>
          Alcairo, John Clarence M.
        </h2>

        <h3>Information Technology Student</h3>

        <p style={{ marginTop: "10px" }}>
          <em>"Learning Today, Building Tomorrow"</em>
        </p>
      </div>

      <div className="grid">
        <div className="card">
          <h2>Technical Skills</h2>
          <ul>
            <li>Networking</li>
            <li>Cisco Packet Tracer</li>
            <li>HTML</li>
            <li>SQL/MySQL</li>
          </ul>
        </div>

        <div className="card">
          <h2>Education</h2>
          <p>
            Bachelor of Science in Information Technology
          </p>
          <p>
            Pamantasan ng Lungsod ng San Pablo
          </p>
          <p>
            Incoming 3rd Year Student
          </p>
        </div>

        <div className="card">
          <h2>Career Goals</h2>
          <ul>
            <li>Software Developer</li>
            <li>Network Engineer</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h2>Featured Project</h2>

        <h3>UniWear</h3>

        <p>
          A prototype uniform ordering system developed
          specifically for PLSP students.
        </p>

        <br />

        <Link href="/projects" className="btn">
          View Projects
        </Link>
      </div>

      <div className="card">
        <h2>Achievements Preview</h2>

        <ul>
          <li>With Honors</li>
          <li>Achiever</li>
          <li>NC II CSS Holder</li>
        </ul>

        <br />

        <Link href="/achievements" className="btn">
          View Achievements
        </Link>
      </div>
    </div>
  );
}