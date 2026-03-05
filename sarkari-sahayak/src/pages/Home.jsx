import { Link } from "react-router-dom";

function Home() {
  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "hsl(213, 36%, 95%)", // govt-style light background
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, Arial, sans-serif",
  };

  const cardStyle = {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "4px",
    width: "100%",
    maxWidth: "600px",
    boxShadow: "0 0 8px rgba(0,0,0,0.1)",
    borderTop: "6px solid #0f4c81", // govt blue
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "2.2rem",
    fontWeight: "600",
    color: "#0f4c81",
    marginBottom: "10px",
  };

  const subtitleStyle = {
    fontSize: "1rem",
    color: "#374151",
    marginBottom: "30px",
    lineHeight: "1.6",
  };

  const buttonStyle = {
    padding: "12px 28px",
    fontSize: "1rem",
    backgroundColor: "#0f4c81",
    color: "#ffffff",
    border: "none",
    borderRadius: "3px",
    cursor: "pointer",
    fontWeight: "500",
  };

  const footerNoteStyle = {
    marginTop: "25px",
    fontSize: "0.85rem",
    color: "#6b7280",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Sarkari Sahayak</h1>

        <p style={subtitleStyle}>
          An official-style digital assistant to help Indian citizens discover
          and understand government schemes they are eligible for.
        </p>

        <Link to="/check-eligibility" style={{ textDecoration: "none" }}>
          <button style={buttonStyle}>Check Eligibility</button>
        </Link>

        <div style={footerNoteStyle}>
          Government of India · Digital Services Initiative
        </div>
      </div>
    </div>
  );
}

export default Home;
