import { useState } from "react";
// import schemes from "../data/scheme";
import SchemeList from "../components/SchemeList";

function EligibilityForm() {
  const [formData, setFormData] = useState({
    age: "",
    income: "",
    state: "",
    category: "",
    occupation: "",
  });
  // const [submittedData, setSubmittedData] = useState(null);
  const [eligibleSchemes, setEligibleSchemes] = useState([]);
  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #9ca3af",
    borderRadius: "4px",
    fontSize: "1rem",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#1e40af",
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "pointer",
  };
  const headingStyle = {
    textAlign: "center",
    marginBottom: "20px",
    color: "#1e3a8a",
  };
  const pageStyle = {
    backgroundColor: "#f1f5f9",
    display: "block",
    margin: "auto",
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  };
  const second = {
    margin: "auto",
    display: "block",
    width: "100%",
  };
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/check-eligibility",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            age: Number(formData.age),
            income: Number(formData.income),
            state: formData.state,
            category: formData.category,
            occupation: formData.occupation,
          }),
        },
      );

      const data = await response.json();
      setEligibleSchemes(data);
      console.log("hii", data);
    } catch (error) {
      console.error("Error fetching eligibility:", error);
    }
  }

  return (
    <div style={pageStyle}>
      <div style={second}>
        <h2 style={headingStyle}>Check Your Eligibility</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="income"
            placeholder="Annual Income"
            value={formData.income}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select State</option>
            <option value="UP">Uttar Pradesh</option>
            <option value="MH">Maharashtra</option>
            <option value="DL">Delhi</option>
          </select>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Category</option>
            <option value="GEN">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>

          <select
            name="occupation"
            value={formData.occupation}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Occupation</option>
            <option value="student">Student</option>
            <option value="farmer">Farmer</option>
            <option value="unemployed">Unemployed</option>
          </select>

          <button type="submit" style={buttonStyle}>
            Check Schemes
          </button>
        </form>
        {/* <SchemeResult data={submittedData} /> */}
        <SchemeList schemes={eligibleSchemes} headingStyle={headingStyle} />
      </div>
    </div>
  );
}

export default EligibilityForm;
