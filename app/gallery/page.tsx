import Image from "next/image";

export default function Gallery() {
  return (
    <div className="fade-in">
      <h1 className="page-title">Gallery</h1>

      <div className="grid">

        <div className="card">
          <Image
            src="/projects/uniwear.png"
            alt="Project"
            width={400}
            height={250}
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <h3 style={{ marginTop: "10px" }}>
            Project Showcase
          </h3>
        </div>

        <div className="card">
          <Image
            src="/certificates/nc2.jpg"
            alt="Certificate"
            width={400}
            height={250}
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <h3 style={{ marginTop: "10px" }}>
            NC II Certificate
          </h3>
        </div>

        <div className="card">
          <Image
            src="/hobbies/guitar.jpg"
            alt="Music"
            width={400}
            height={250}
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <h3 style={{ marginTop: "10px" }}>
            Musical Instruments
          </h3>
        </div>

        <div className="card">
          <Image
            src="/hobbiess/sports.jpg"
            alt="Sports"
            width={400}
            height={250}
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <h3 style={{ marginTop: "10px" }}>
            Sports Activities
          </h3>
        </div>

      

      </div>
    </div>
  );
}