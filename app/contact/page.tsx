import Link from "next/link";

export default function Contact() {
  return (
    <div className="fade-in">
      <h1 className="page-title">Contact Me</h1>

      <div className="grid">

        <div className="card">
          <h2>Contact Information</h2>

          <p>
            <strong>Email:</strong>
            <br />
            clarencealcairo50@gmail.com
          </p>

          <br />

          <p>
            <strong>Phone:</strong>
            <br />
            09982329020
          </p>

          <br />

          <p>
            <strong>Facebook:</strong>
            <br />
            Alcairo Clarence
          </p>

          <br />

          <p>
            <strong>Instagram:</strong>
            <br />
            @clai_cairo
          </p>

          <br />

          <Link
            href="https://github.com/clarencealcairo50-lang"
            target="_blank"
            className="btn"
          >
            Visit GitHub
          </Link>
        </div>

        <div className="card">
          <h2>Send a Message</h2>

          <form>
            <input
              type="text"
              placeholder="Enter your name"
            />

            <input
              type="email"
              placeholder="Enter your email"
            />

            <textarea
              placeholder="Write your message here..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}