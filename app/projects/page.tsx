import Image from "next/image";

export default function Projects() {
  return (
    <div className="fade-in">
      <h1 className="page-title">Projects</h1>

      <div className="card">
        <Image
          src="/projects/uniwear.png"
          alt="UniWear"
          width={800}
          height={400}
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "10px",
          }}
        />

        <br />
        <br />

        <h2>UniWear</h2>

        <p>
          UniWear is a prototype uniform ordering system
          developed specifically for students of Pamantasan
          ng Lungsod ng San Pablo.
        </p>

        <br />

        <p>
          The project was created by a team of six members.
          My primary responsibility was database development
          and management.
        </p>

        <br />

        <h3>Technologies Used</h3>

        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>PHP</li>
          <li>MySQL</li>
        </ul>

        <br />

        <p>
          <strong>Status:</strong> Prototype
        </p>

        <p>
          <strong>Date Created:</strong> May 2026
        </p>
      </div>
    </div>
  );
}