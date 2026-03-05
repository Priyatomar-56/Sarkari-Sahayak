function SchemeList({ schemes }) {
  if (!schemes && schemes.length === 0) {
    return (
      <p style={{ marginTop: "20px" }}>No schemes found for your profile.</p>
    );
  }
  console.log("she", schemes);
  const cardStyle = {
    border: "1px solid #d1d5db",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "6px",
    backgroundColor: "#ffffff",
  };

  const titleStyle = {
    color: "#1e3a8a",
    marginBottom: "8px",
  };

  // const textStyle = {
  //   color: "#374151",
  //   marginBottom: "10px",
  //   fontSize: "0.95rem",
  // };

  return (
    <div style={{ marginTop: "30px" }}>
      <h3 style={{ color: "#1e3a8a", marginBottom: "15px" }}>
        Eligible Schemes
      </h3>

      {schemes.map((scheme) => (
        <div key={scheme.id} style={cardStyle}>
          <h4 style={titleStyle}>{scheme}</h4>

          {/* <p style={textStyle}>{scheme.description}</p> */}

          {/* <strong>Documents Required:</strong> */}
          {/* <ul>
            {scheme.documents.map((doc, index) => (
              <li key={index}>{doc}</li>
            ))}
          </ul> */}
        </div>
      ))}
    </div>
  );
}

export default SchemeList;
