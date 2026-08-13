import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> achievements
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Engineering</h4>
                <h5>Artificial Intelligence & Machine Learning</h5>
              </div>
              <h3>2024 - 2028</h3>
            </div>
            <p>
              Shetty Institute of Technology, Kalaburagi, Karnataka. Focused on
              AI/ML, data structures, software development, databases, operating
              systems, and computer networks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Pre-University Course</h4>
                <h5>Science</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Ajeet PU College, Bagalkot. Built the academic foundation for
              engineering and technical problem-solving.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Innovation & Robotics</h4>
                <h5>Competitions & Hackathons</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Participated in NASA International Space Apps Challenge, TechnoXian
              World Cup, INX Tumkur Hackathon, InnovateX 3.0, and AVIRAT 2025,
              with active contribution to robotics and technology projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

