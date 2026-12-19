<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit();
}

function clean($value) {
    return htmlspecialchars(trim($value), ENT_QUOTES, "UTF-8");
}

$fullname = isset($_POST["fullname"]) ? clean($_POST["fullname"]) : "";
$email = isset($_POST["email"]) ? clean($_POST["email"]) : "";
$phone = isset($_POST["phone"]) ? clean($_POST["phone"]) : "";
$dob = isset($_POST["dob"]) ? clean($_POST["dob"]) : "";
$gender = isset($_POST["gender"]) ? clean($_POST["gender"]) : "";
$course = isset($_POST["course"]) ? clean($_POST["course"]) : "";
$qualification = isset($_POST["qualification"]) ? clean($_POST["qualification"]) : "";
$city = isset($_POST["city"]) ? clean($_POST["city"]) : "";
$address = isset($_POST["address"]) ? clean($_POST["address"]) : "";

$skillsText = "None selected";
if (isset($_POST["skills"]) && is_array($_POST["skills"]) && count($_POST["skills"]) > 0) {
    $cleanedSkills = array();
    for ($i = 0; $i < count($_POST["skills"]); $i++) {
        $cleanedSkills[] = clean($_POST["skills"][$i]);
    }
    $skillsText = implode(", ", $cleanedSkills);
}

$appId = "APP-" . rand(100000, 999999);
date_default_timezone_set("Asia/Kolkata");
$submittedAt = date("d M Y, h:i A");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registration Confirmation</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <span class="badge">Registration Successful</span>
      <h1>Application Summary</h1>
      <p>Your registration details have been recorded and formatted below.</p>
    </div>

    <div class="meta">
      <div><strong>Application ID:</strong> <?php echo $appId; ?></div>
      <div><strong>Submitted On:</strong> <?php echo $submittedAt; ?></div>
    </div>

    <table class="summary-table">
      <tr>
        <th>Full Name</th>
        <td><?php echo $fullname; ?></td>
      </tr>
      <tr>
        <th>Email Address</th>
        <td><?php echo $email; ?></td>
      </tr>
      <tr>
        <th>Phone Number</th>
        <td><?php echo $phone; ?></td>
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
        <th>Selected Program</th>
        <td><?php echo $course; ?></td>
      </tr>
      <tr>
        <th>Highest Qualification</th>
        <td><?php echo $qualification; ?></td>
      </tr>
      <tr>
        <th>Technical Skills</th>
        <td><?php echo $skillsText; ?></td>
      </tr>
      <tr>
        <th>City</th>
        <td><?php echo $city; ?></td>
      </tr>
      <tr>
        <th>Residential Address</th>
        <td><?php echo nl2br($address); ?></td>
      </tr>
    </table>

    <div class="actions no-print">
      <button type="button" class="btn btn-primary" onclick="window.print()">Print Application</button>
      <a href="index.html" class="btn btn-outline">Submit Another Response</a>
    </div>
  </div>
</body>
</html>