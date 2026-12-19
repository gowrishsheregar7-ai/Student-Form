$(document).ready(function () {
  var samples = [
    {
      fullname: "Rohan Deshmukh",
      dob: "2007-04-18",
      gender: "Male",
      bloodgroup: "B+",
      email: "rohan.deshmukh@example.com",
      phone: "9823456710",
      guardian: "Vikram Deshmukh",
      guardianPhone: "9823001122",
      department: "Computer Science & Engineering",
      prevSchool: "Fergusson Junior College, Pune",
      percentage: "91.4",
      passYear: "2026",
      activities: ["Sports", "Robotics"],
      city: "Pune",
      state: "Maharashtra",
      address: "24 Shivajinagar, Near JM Road, Pune - 411005"
    },
    {
      fullname: "Ananya Iyer",
      dob: "2007-09-05",
      gender: "Female",
      bloodgroup: "O+",
      email: "ananya.iyer@example.com",
      phone: "9445123490",
      guardian: "Ramesh Iyer",
      guardianPhone: "9445007788",
      department: "Electronics & Communication",
      prevSchool: "Vidya Mandir Senior Secondary School, Chennai",
      percentage: "94.2",
      passYear: "2026",
      activities: ["Music & Arts", "Debate Club"],
      city: "Chennai",
      state: "Tamil Nadu",
      address: "12 Luz Church Road, Mylapore, Chennai - 600004"
    },
    {
      fullname: "Devansh Verma",
      dob: "2006-12-21",
      gender: "Male",
      bloodgroup: "A+",
      email: "devansh.verma@example.com",
      phone: "9829012345",
      guardian: "Sanjay Verma",
      guardianPhone: "9829554433",
      department: "Mechanical Engineering",
      prevSchool: "St. Xavier's Senior Secondary School, Jaipur",
      percentage: "88.6",
      passYear: "2025",
      activities: ["Sports", "NCC / NSS"],
      city: "Jaipur",
      state: "Rajasthan",
      address: "56 Malviya Nagar, Sector 4, Jaipur - 302017"
    }
  ];

  var sampleIndex = 0;

  $("#sampleBtn").on("click", function () {
    sampleIndex = (sampleIndex + 1) % samples.length;
    var data = samples[sampleIndex];

    $("#fullname").val(data.fullname);
    $("#dob").val(data.dob);
    $("input[name='gender'][value='" + data.gender + "']").prop("checked", true);
    $("#bloodgroup").val(data.bloodgroup);
    $("#email").val(data.email);
    $("#phone").val(data.phone);
    $("#guardian").val(data.guardian);
    $("#guardianPhone").val(data.guardianPhone);
    $("#department").val(data.department);
    $("#prevSchool").val(data.prevSchool);
    $("#percentage").val(data.percentage);
    $("#passYear").val(data.passYear);
    $("#city").val(data.city);
    $("#state").val(data.state);
    $("#address").val(data.address);
    $("#declaration").prop("checked", true);

    $("input[name='activities[]']").prop("checked", false);
    for (var i = 0; i < data.activities.length; i++) {
      $("input[name='activities[]'][value='" + data.activities[i] + "']").prop("checked", true);
    }

    $("#errorBox").slideUp();
  });

  $("#appForm").on("submit", function (e) {
    var errors = [];
    var fullname = $("#fullname").val().trim();
    var dob = $("#dob").val().trim();
    var bloodgroup = $("#bloodgroup").val();
    var email = $("#email").val().trim();
    var phone = $("#phone").val().trim();
    var guardian = $("#guardian").val().trim();
    var guardianPhone = $("#guardianPhone").val().trim();
    var department = $("#department").val();
    var prevSchool = $("#prevSchool").val().trim();
    var percentage = parseFloat($("#percentage").val());
    var passYear = $("#passYear").val();
    var city = $("#city").val().trim();
    var state = $("#state").val().trim();
    var address = $("#address").val().trim();
    var declared = $("#declaration").is(":checked");

    if (fullname === "") {
      errors.push("Student Full Name is required.");
    }
    if (dob === "") {
      errors.push("Date of Birth is required.");
    }
    if (bloodgroup === "") {
      errors.push("Please select a Blood Group.");
    }
    if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      errors.push("Enter a valid Student Email.");
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      errors.push("Student Phone must be exactly 10 digits.");
    }
    if (guardian === "") {
      errors.push("Parent / Guardian Name is required.");
    }
    if (!/^[0-9]{10}$/.test(guardianPhone)) {
      errors.push("Parent / Guardian Phone must be exactly 10 digits.");
    }
    if (department === "") {
      errors.push("Please select a Department.");
    }
    if (prevSchool === "") {
      errors.push("Previous School / PU College is required.");
    }
    if (isNaN(percentage) || percentage < 0 || percentage > 100) {
      errors.push("Enter a valid 12th / PUC Percentage between 0 and 100.");
    }
    if (passYear === "") {
      errors.push("Please select Year of Passing.");
    }
    if (city === "" || state === "" || address === "") {
      errors.push("Complete City, State, and Residential Address are required.");
    }
    if (!declared) {
      errors.push("Please accept the declaration before submitting.");
    }

    if (errors.length > 0) {
      e.preventDefault();
      var errorHtml = "<strong>Please correct the following:</strong><ul>";
      for (var i = 0; i < errors.length; i++) {
        errorHtml += "<li>" + errors[i] + "</li>";
      }
      errorHtml += "</ul>";
      $("#errorBox").html(errorHtml).slideDown();
      $("html, body").animate({ scrollTop: 0 }, 300);
    } else {
      $("#errorBox").slideUp();
    }
  });
});