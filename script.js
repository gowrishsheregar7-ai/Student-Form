$(document).ready(function () {
  var samples = [
    {
      fullname: "Aarav Kulkarni",
      email: "aarav.kulkarni@example.com",
      phone: "9876543210",
      dob: "2004-05-14",
      gender: "Male",
      course: "Full Stack Web Development",
      qualification: "B.Sc. Computer Science",
      city: "Bengaluru",
      skills: ["HTML/CSS", "JavaScript"],
      address: "42 MG Road, Indiranagar, Bengaluru, Karnataka"
    },
    {
      fullname: "Meera Nair",
      email: "meera.nair@example.com",
      phone: "9123456780",
      dob: "2003-11-22",
      gender: "Female",
      course: "Data Science & Analytics",
      qualification: "BCA",
      city: "Kochi",
      skills: ["Python", "SQL"],
      address: "18 Panampilly Nagar, Ernakulam, Kochi, Kerala"
    },
    {
      fullname: "Kabir Mehta",
      email: "kabir.mehta@example.com",
      phone: "9988776655",
      dob: "2005-02-09",
      gender: "Male",
      course: "Cloud Computing Essentials",
      qualification: "B.Tech Information Technology",
      city: "Pune",
      skills: ["HTML/CSS", "PHP", "SQL"],
      address: "77 Baner Road, Aundh, Pune, Maharashtra"
    }
  ];

  var sampleIndex = 0;

  $("#sampleBtn").on("click", function () {
    sampleIndex = (sampleIndex + 1) % samples.length;
    var data = samples[sampleIndex];

    $("#fullname").val(data.fullname);
    $("#email").val(data.email);
    $("#phone").val(data.phone);
    $("#dob").val(data.dob);
    $("input[name='gender'][value='" + data.gender + "']").prop("checked", true);
    $("#course").val(data.course);
    $("#qualification").val(data.qualification);
    $("#city").val(data.city);
    $("#address").val(data.address);
    $("#terms").prop("checked", true);

    $("input[name='skills[]']").prop("checked", false);
    for (var i = 0; i < data.skills.length; i++) {
      $("input[name='skills[]'][value='" + data.skills[i] + "']").prop("checked", true);
    }

    $("#errorBox").slideUp();
  });

  $("#regForm").on("submit", function (e) {
    var errors = [];
    var fullname = $("#fullname").val().trim();
    var email = $("#email").val().trim();
    var phone = $("#phone").val().trim();
    var dob = $("#dob").val().trim();
    var course = $("#course").val();
    var qualification = $("#qualification").val().trim();
    var city = $("#city").val().trim();
    var address = $("#address").val().trim();
    var termsChecked = $("#terms").is(":checked");

    if (fullname === "") {
      errors.push("Full Name is required.");
    }
    if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      errors.push("Enter a valid Email Address.");
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      errors.push("Phone Number must be exactly 10 digits.");
    }
    if (dob === "") {
      errors.push("Date of Birth is required.");
    }
    if (course === "") {
      errors.push("Please select a Program.");
    }
    if (qualification === "") {
      errors.push("Highest Qualification is required.");
    }
    if (city === "") {
      errors.push("City is required.");
    }
    if (address === "") {
      errors.push("Residential Address is required.");
    }
    if (!termsChecked) {
      errors.push("Please confirm that the entered details are accurate.");
    }

    if (errors.length > 0) {
      e.preventDefault();
      var errorHtml = "<strong>Please fix the following:</strong><ul>";
      for (var i = 0; i < errors.length; i++) {
        errorHtml += "<li>" + errors[i] + "</li>";
      }
      errorHtml += "</ul>";
      $("#errorBox").html(errorHtml).slideDown();
    } else {
      $("#errorBox").slideUp();
    }
  });
});