import { useEffect, useState } from "react";
import selfie from "./assets/selfie3135intro.jpeg";

const pageTitles = {
  home: "Home",
  introduction: "Introduction",
  contract: "Contract",
  about: "About"
};

function Header({ currentPage, setCurrentPage }) {
  return (
    <header>
      <h1>Shea Stanton&apos;s Swift Shark | ITIS3135</h1>

      <nav>
        <a
          href="#home"
          onClick={() => setCurrentPage("home")}
          className={currentPage === "home" ? "active-link" : ""}
        >
          Home
        </a>

        <a
          href="#introduction"
          onClick={() => setCurrentPage("introduction")}
          className={currentPage === "introduction" ? "active-link" : ""}
        >
          Introduction
        </a>

        <a
          href="#contract"
          onClick={() => setCurrentPage("contract")}
          className={currentPage === "contract" ? "active-link" : ""}
        >
          Contract
        </a>

        <a
          href="#about"
          onClick={() => setCurrentPage("about")}
          className={currentPage === "about" ? "active-link" : ""}
        >
          About
        </a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <p>
        Designed and developed by{" "}
        <a href="https://webpages.charlotte.edu/bstanto1/itis3135/stantonfranchise.co/index.html">
          Stanton Franchise
        </a>{" "}
        ©2026
      </p>

      <p className="validation-links">
        <a
          href="https://validator.w3.org/check?uri=referer"
          target="_blank"
          rel="noopener noreferrer"
        >
          Validate HTML
        </a>
        {" | "}
        <a
          href="https://jigsaw.w3.org/css-validator/check/referer"
          target="_blank"
          rel="noopener noreferrer"
        >
          Validate CSS
        </a>
      </p>
    </footer>
  );
}

function Home() {
  return (
    <main>
      <h2>Home</h2>

      <section>
        <h3>Welcome to My ITIS3135 Course Site</h3>

        <p>
          This website contains my work for ITIS3135: Front-End Web Application
          Development. It includes my introduction, course contract, projects,
          exercises, and other pages created throughout the semester.
        </p>

        <p>
          The goal of this site is to practice building organized, accessible,
          and visually consistent webpages while improving my HTML, CSS, and
          front-end design skills.
        </p>
      </section>

      <section>
        <h3>What You Can Find Here</h3>

        <ul>
          <li>My personal introduction page for the course.</li>
          <li>My course contract and required class pages.</li>
          <li>Practice assignments for layout, images, tables, forms, and navigation.</li>
          <li>Projects that show my progress with front-end web development.</li>
        </ul>
      </section>

      <section>
        <h3>Site Updates</h3>

        <p>
          As the semester continues, I will keep updating this site with new
          assignments, improvements, and corrections based on course standards
          and feedback.
        </p>
      </section>
    </main>
  );
}

function Introduction() {
  return (
    <main>
      <h2>Introduction</h2>

      <section>
        <h3>Shea Stanton | Swift Shark</h3>

        <figure>
          <img src={selfie} alt="Shea Stanton after climbing Crowders Mountain" />
          <figcaption>After climbing Crowders Mountain last week</figcaption>
        </figure>

        <p>
          I am a rising senior at UNC Charlotte studying a double major in
          Cybersecurity and Artificial Intelligence. Outside of computer science,
          I enjoy outdoor activities, going to the gym, hanging out with friends,
          and making money.
        </p>

        <p>
          I have coding experience in Python, Java, and SQL, and I plan to
          strengthen my knowledge in these three languages while learning new
          coding languages.
        </p>
      </section>

      <section>
        <h3>Background Information</h3>

        <ul>
          <li>
            <strong>Personal Background:</strong> I am from Wilmington, North
            Carolina, but I have lived in Charlotte since I was 8 years old.
          </li>

          <li>
            <strong>Professional Background:</strong> I own a business and have
            previously worked in customer service and warehouse jobs.
          </li>

          <li>
            <strong>Academic Background:</strong> I am a transfer student from
            CPCC going into my third semester at UNC Charlotte.
          </li>

          <li>
            <strong>Primary Work Computer &amp; Location:</strong> I use a MacBook
            on macOS 26.5 in my apartment.
          </li>
        </ul>
      </section>

      <section>
        <h3>Courses and Quote</h3>

        <ul>
          <li>
            <strong>ITIS 3135 - Front-End Web Development:</strong> This course
            is a requirement for my Cybersecurity major.
          </li>

          <li>
            <strong>ITCS 3156 - Introduction to Machine Learning:</strong> This
            course is an Artificial Intelligence course requirement.
          </li>
        </ul>

        <blockquote>
          <p>
            “You will never realize the value of a moment until it becomes a memory.”
          </p>

          <p>
            <cite>— Shea Stanton</cite>
          </p>
        </blockquote>
      </section>
    </main>
  );
}

function Contract() {
  return (
    <main>
      <h2>Contract</h2>

      <section>
        <h3>Course Contract Agreement</h3>

        <p>
          I, <a href="#introduction">Shea Stanton</a>, agree to abide by the terms
          of the course contract in my Summer 2026, ITIS3135, Front-End Web
          Application Development course with my instructor.
        </p>
      </section>

      <section>
        <h3>Public Work and Attendance</h3>

        <p>
          I understand that all work that I do on publicly available online tools
          will be available to the world, and will not put information there that
          is inappropriate for schoolwork, or that I wish to keep private.
        </p>

        <p>
          I also understand that it is my work that counts for attendance, not
          logins or showing up for class. As such, failure to turn in assignments
          may show as absences.
        </p>
      </section>

      <section>
        <h3>Academic Integrity</h3>

        <p>
          I understand that given the structure and content of this class, it is
          possible to find many examples online or even view my classmates’ code
          directly. I swear that I will only use these resources to learn and will
          not cut and paste code except where I have properly given credit, and
          never from my classmates.
        </p>

        <p>
          Signed: <em>Shea Stanton, May 28, 2026</em>
        </p>
      </section>
    </main>
  );
}

function About() {
  return (
    <main>
      <h2>About</h2>

      <section>
        <h3>About This Course Site</h3>

        <p>
          This page is built in part to demonstrate my work for the Charlotte
          course ITIS3135: Front-End Web Application Development. This course
          focuses on helping students gain relevant experience with front-end web
          application development through hands-on website projects.
        </p>

        <p>
          Throughout the course, students build multiple connected websites using
          different tools, techniques, validators, and development workflows.
        </p>
      </section>

      <section>
        <h3>Tools Used in This Course</h3>

        <ul>
          <li>VS Code</li>
          <li>Emmet within VS Code</li>
          <li>SFTP through FileZilla</li>
          <li>Git through GitHub Desktop and GitHub.com</li>
          <li>Various browser developer tools</li>
          <li>The Accumulus Validator</li>
        </ul>
      </section>

      <section>
        <h3>Sites Built During the Course</h3>

        <ul>
          <li>Personal home portfolio</li>
          <li>This course site</li>
          <li>Design firm site</li>
          <li>Whimsical product company</li>
          <li>Client project website</li>
        </ul>

        <p>
          The goal is to make sure each site is clearly connected, organized,
          validated, and designed with a consistent look and feel.
        </p>
      </section>
    </main>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    document.title =
      "Shea Stanton's Swift Shark | ITIS3135 | " + pageTitles[currentPage];
  }, [currentPage]);

  return (
    <>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {currentPage === "home" && <Home />}
      {currentPage === "introduction" && <Introduction />}
      {currentPage === "contract" && <Contract />}
      {currentPage === "about" && <About />}

      <Footer />
    </>
  );
}

export default App;