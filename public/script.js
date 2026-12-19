const form = document.getElementById("appForm");
const sampleButton = document.getElementById("sampleBtn");

if (form && sampleButton) {
  const samples = [
    {
      fullname: "Rohan Example",
      dob: "2007-04-18",
      gender: "Male",
      bloodgroup: "B+",
      email: "rohan@example.com",
      phone: "0000000001",
      guardian: "Vikram Example",
      guardianPhone: "0000000002",
      department: "Computer Science & Engineering",
      prevSchool: "Example Junior College",
      percentage: "91.4",
      passYear: "2026",
      "activities[]": ["Sports", "Robotics"],
      city: "Pune",
      state: "Maharashtra",
      address: "24 Example Road, Pune"
    },
    {
      fullname: "Ananya Example",
      dob: "2007-09-05",
      gender: "Female",
      bloodgroup: "O+",
      email: "ananya@example.com",
      phone: "0000000003",
      guardian: "Ramesh Example",
      guardianPhone: "0000000004",
      department: "Electronics & Communication",
      prevSchool: "Example Senior Secondary School",
      percentage: "94.2",
      passYear: "2026",
      "activities[]": ["Music & Arts", "Debate Club"],
      city: "Chennai",
      state: "Tamil Nadu",
      address: "12 Example Road, Chennai"
    },
    {
      fullname: "Devansh Example",
      dob: "2006-12-21",
      gender: "Male",
      bloodgroup: "A+",
      email: "devansh@example.com",
      phone: "0000000005",
      guardian: "Sanjay Example",
      guardianPhone: "0000000006",
      department: "Mechanical Engineering",
      prevSchool: "Example Secondary School",
      percentage: "88.6",
      passYear: "2025",
      "activities[]": ["Sports", "NCC / NSS"],
      city: "Jaipur",
      state: "Rajasthan",
      address: "56 Example Road, Jaipur"
    }
  ];

  let lastSample;
  sampleButton.hidden = false;
  sampleButton.addEventListener("click", () => {
    const choices = samples.filter((sample) => sample !== lastSample);
    const sample = choices[Math.floor(Math.random() * choices.length)];
    for (const [name, value] of Object.entries(sample)) {
      const field = form.elements.namedItem(name);
      if (Array.isArray(value)) {
        for (const checkbox of field) {
          checkbox.checked = value.includes(checkbox.value);
        }
      } else {
        field.value = value;
      }
    }
    form.elements.namedItem("declaration").checked = true;
    lastSample = sample;
  });
}

document.getElementById("printApplication")?.addEventListener("click", () => window.print());
