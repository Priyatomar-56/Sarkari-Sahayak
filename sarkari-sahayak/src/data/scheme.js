const schemes = [
  {
    id: 1,
    name: "UP Scholarship",
    description:
      "Financial assistance for students belonging to reserved categories pursuing higher education.",
    minAge: 18,
    maxIncome: 300000,
    state: "UP",
    category: ["SC", "ST", "OBC"],
    occupation: "student",
    documents: [
      "Aadhaar Card",
      "Income Certificate",
      "Caste Certificate",
      "College ID",
    ],
  },
  {
    id: 2,
    name: "PM Kisan Yojana",
    description:
      "Income support scheme providing financial aid to eligible farmer families.",
    minAge: 18,
    maxIncome: 200000,
    state: "ANY",
    category: ["GEN", "OBC", "SC", "ST"],
    occupation: "farmer",
    documents: ["Aadhaar Card", "Land Records", "Bank Account Details"],
  },
  {
    id: 3,
    name: "Unemployment Allowance",
    description:
      "Monthly allowance for educated unemployed youth seeking jobs.",
    minAge: 21,
    maxIncome: 250000,
    state: "ANY",
    category: ["GEN", "OBC", "SC", "ST"],
    occupation: "unemployed",
    documents: ["Aadhaar Card", "Residence Proof", "Education Certificates"],
  },
];

export default schemes;
