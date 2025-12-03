import React from "react";

const Home = () => {
  const subjects = [
    {
      name: "Web Technology",
      description: "Learn the fundamentals of web development including HTML, CSS, JavaScript, and modern frameworks.",
    },
    {
      name: "SQL",
      description: "Master database management, queries, and data manipulation to handle real-world applications.",
    },
    {
      name: "React",
      description: "Build dynamic and responsive web applications with React and its ecosystem.",
    },
    {
      name: "Java",
      description: "Understand object-oriented programming, algorithms, and develop robust backend systems.",
    },
    {
      name: "Testing",
      description: "Learn testing techniques, QA methodologies, and how to ensure software quality.",
    },
    {
      name: "Python",
      description: "Explore Python for programming, data analysis, AI, and automation projects.",
    },
  ];

  return (
    <div className="container mt-5">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="display-4">Welcome to Our Learning Dashboard</h1>
        <p className="lead">
          Explore various subjects and strengthen your skills with expert guidance and structured learning paths.
        </p>
      </div>

      {/* Subjects Cards */}
      <div className="row g-4">
        {subjects.map((subject, index) => (
          <div key={index} className="col-md-4">
            <div className="card shadow-sm h-100 text-center">
              <div className="card-body">
                <h5 className="card-title">{subject.name}</h5>
                <p className="card-text">{subject.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer / Info Section */}
      <div className="text-center mt-5">
        <p className="">
          This dashboard provides an overview of subjects to help learners focus on key areas of technology and programming.
        </p>
      </div>
    </div>
  );
};

export default Home;
