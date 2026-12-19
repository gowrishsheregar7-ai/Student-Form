<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit();
}

function clean($value) {
    return htmlspecialchars(trim($value), ENT_QUOTES, "UTF-8");
}

$fullname = isset($_POST["fullname"]) ? clean($_POST["fullname"]) : "";
$dob = isset($_POST["dob"]) ? clean($_POST["dob"]) : "";
$gender = isset($_POST["gender"]) ? clean($_POST["gender"]) : "";
$bloodgroup = isset($_POST["bloodgroup"]) ? clean($_POST["bloodgroup"]) : "";
$email = isset($_POST["email"]) ? clean($_POST["email"]) : "";
$phone = isset($_POST["phone"]) ? clean($_POST["phone"]) : "";
$guardian = isset($_POST["guardian"]) ? clean($_POST["guardian"]) : "";
$guardianPhone = isset($_POST["guardianPhone"]) ? clean($_POST["guardianPhone"]) : "";
$department = isset($_POST["department"]) ? clean($_POST["department"]) : "";
$prevSchool = isset($_POST["prevSchool"]) ? clean($_POST["prevSchool"]) : "";
$percentage = isset($_POST["percentage"]) ? clean($_POST["percentage"]) : "";
$passYear = isset($_POST["passYear"]) ? clean($_POST["passYear"]) : "";
$city = isset($_POST["city"]) ? clean($_POST["city"]) : "";
$state = isset($_POST["state"]) ? clean($_POST["state"]) : "";
$address = isset($_POST["address"]) ? clean($_POST["address"]) : "";

$activitiesText = "None selected";
if (isset($_POST["activities"]) && is_array($_POST["activities"]) && count($_POST["activities"]) > 0) {
    $cleanedActivities = array();
    for ($i = 0; $i < count($_POST["activities"]); $i++) {
        $cleanedActivities[] = clean($_POST["activities"][$i]);
    }
    $activitiesText = implode(", ", $cleanedActivities);
}

$appId = "ADM-2026-" . rand(1000, 9999);
date_default_timezone_set("Asia/Kolkata");
$submittedAt = date("d M Y, h:i A");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Application Submitted</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <span class="badge">Application Submitted Successfully</span>
      <h1>Student Application Summary</h1>
      <p>Undergraduate Admissions | Academic Year 2026–2027</p>
    </div>

    <div class="meta">
      <div><strong>Application No:</strong> <?php echo $appId; ?></div>
      <div><strong>Submitted On:</strong> <?php echo $submittedAt; ?></div>
    </div>

    <h2 class="section-title">Personal Information</h2>
    <table class="summary-table">
      <tr>
        <th>Student Full Name</th>
        <td><?php echo $fullname; ?></td>
      </tr>
      <tr>
        <th>Date of Birth</th>
        <td><?php echo $dob; ?></td>
      </tr>
      <tr>
        <th>Gender</th>
        <td><?php echo $gender; ?></td>
      </tr>
      <tr>
        <th>Blood Group</th>
        <td><?php echo $bloodgroup; ?></td>
      </tr>
      <tr>
        <th>Student Email</th>
        <td><?php echo $email; ?></td>
      </tr>
      <tr>
        <th>Student Phone</th>
        <td><?php echo $phone; ?></td>
      </tr>
      <tr>
        <th>Parent / Guardian Name</th>
        <td><?php echo $guardian; ?></td>
      </tr>
      <tr>
        <th>Parent / Guardian Phone</th>
        <td><?php echo $guardianPhone; ?></td>
      </tr>
    </table>

    <h2 class="section-title">Academic Details</h2>
    <table class="summary-table">
      <tr>
        <th>Department Applied</th>
        <td><?php echo $department; ?></td>
      </tr>
      <tr>
        <th>Previous School / College</th>
        <td><?php echo $prevSchool; ?></td>
      </tr>
      <tr>
        <th>12th / PUC Percentage</th>
        <td><?php echo $percentage; ?>%</td>
      </tr>
      <tr>
        <th>Year of Passing</th>
        <td><?php echo $passYear; ?></td>
      </tr>
      <tr>
        <th>Extracurricular Interests</th>
        <td><?php echo $activitiesText; ?></td>
      </tr>
    </table>

    <h2 class="section-title">Contact Address</h2>
    <table class="summary-table">
      <tr>
        <th>City & State</th>
        <td><?php echo $city . ", " . $state; ?></td>
      </tr>
      <tr>
        <th>Residential Address</th>
        <td><?php echo nl2br($address); ?></td>
      </tr>
    </table>

    <div class="actions no-print">
      <button type="button" class="btn btn-primary" onclick="window.print()">Print Application</button>
      <a href="index.html" class="btn btn-outline">Submit Another Application</a>
    </div>
  </div>
</body>
</html>