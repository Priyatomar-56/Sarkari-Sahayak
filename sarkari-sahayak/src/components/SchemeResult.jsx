function SchemeResult({ data }) {
  if (!data) return null;

  return (
    <div>
      <h3>Your Details</h3>
      <p>Age: {data.age}</p>
      <p>Income: ₹{data.income}</p>
      <p>State: {data.state}</p>
      <p>Category: {data.category}</p>
      <p>Occupation: {data.occupation}</p>
    </div>
  );
}

export default SchemeResult;
