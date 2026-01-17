// MongoDB Zen Class Programme - Query Simulation
// This script simulates MongoDB query execution and shows expected results

const sampleData = {
  users: [
    { user_id: "USR001", name: "John Doe", email: "john.doe@example.com", batch: "FSD-B1", enrollment_date: new Date("2020-09-01") },
    { user_id: "USR002", name: "Jane Smith", email: "jane.smith@example.com", batch: "FSD-B1", enrollment_date: new Date("2020-09-01") },
    { user_id: "USR003", name: "Mike Johnson", email: "mike.johnson@example.com", batch: "FSD-B2", enrollment_date: new Date("2020-09-15") },
    { user_id: "USR004", name: "Sarah Wilson", email: "sarah.wilson@example.com", batch: "FSD-B1", enrollment_date: new Date("2020-09-01") },
    { user_id: "USR005", name: "David Brown", email: "david.brown@example.com", batch: "FSD-B1", enrollment_date: new Date("2020-09-01") }
  ],

  topics: [
    { topic_id: "TOP001", title: "JavaScript Fundamentals", taught_date: new Date("2020-10-15"), mentor_id: "MEN001", batch: "FSD-B1" },
    { topic_id: "TOP002", title: "React Components", taught_date: new Date("2020-10-20"), mentor_id: "MEN001", batch: "FSD-B1" },
    { topic_id: "TOP003", title: "Node.js Express Basics", taught_date: new Date("2020-10-25"), mentor_id: "MEN001", batch: "FSD-B1" },
    { topic_id: "TOP004", title: "MongoDB Database Design", taught_date: new Date("2020-10-30"), mentor_id: "MEN001", batch: "FSD-B1" },
    { topic_id: "TOP005", title: "HTML & CSS Basics", taught_date: new Date("2020-11-05"), mentor_id: "MEN002", batch: "FSD-B2" }
  ],

  tasks: [
    {
      task_id: "TSK001", title: "JavaScript Functions Assignment", topic_id: "TOP001",
      assigned_date: new Date("2020-10-16"), due_date: new Date("2020-10-20"), batch: "FSD-B1",
      submissions: [
        { user_id: "USR001", submitted_at: new Date("2020-10-19"), status: "submitted", marks: 85 },
        { user_id: "USR002", submitted_at: null, status: "not_submitted", marks: 0 },
        { user_id: "USR004", submitted_at: new Date("2020-10-20"), status: "submitted", marks: 90 },
        { user_id: "USR005", submitted_at: null, status: "not_submitted", marks: 0 }
      ]
    },
    {
      task_id: "TSK002", title: "React Component Development", topic_id: "TOP002",
      assigned_date: new Date("2020-10-21"), due_date: new Date("2020-10-25"), batch: "FSD-B1",
      submissions: [
        { user_id: "USR001", submitted_at: new Date("2020-10-24"), status: "submitted", marks: 95 },
        { user_id: "USR002", submitted_at: null, status: "not_submitted", marks: 0 },
        { user_id: "USR004", submitted_at: new Date("2020-10-25"), status: "submitted", marks: 88 }
      ]
    },
    {
      task_id: "TSK003", title: "Express API Development", topic_id: "TOP003",
      assigned_date: new Date("2020-10-26"), due_date: new Date("2020-10-30"), batch: "FSD-B1",
      submissions: [
        { user_id: "USR001", submitted_at: new Date("2020-10-29"), status: "submitted", marks: 92 },
        { user_id: "USR004", submitted_at: new Date("2020-10-30"), status: "submitted", marks: 87 }
      ]
    }
  ],

  attendance: [
    { user_id: "USR001", date: new Date("2020-10-15"), topic_id: "TOP001", status: "present", batch: "FSD-B1" },
    { user_id: "USR002", date: new Date("2020-10-15"), topic_id: "TOP001", status: "absent", batch: "FSD-B1" },
    { user_id: "USR004", date: new Date("2020-10-15"), topic_id: "TOP001", status: "present", batch: "FSD-B1" },
    { user_id: "USR005", date: new Date("2020-10-15"), topic_id: "TOP001", status: "absent", batch: "FSD-B1" },
    { user_id: "USR001", date: new Date("2020-10-20"), topic_id: "TOP002", status: "present", batch: "FSD-B1" },
    { user_id: "USR002", date: new Date("2020-10-20"), topic_id: "TOP002", status: "absent", batch: "FSD-B1" },
    { user_id: "USR004", date: new Date("2020-10-20"), topic_id: "TOP002", status: "present", batch: "FSD-B1" },
    { user_id: "USR001", date: new Date("2020-10-25"), topic_id: "TOP003", status: "present", batch: "FSD-B1" },
    { user_id: "USR002", date: new Date("2020-10-25"), topic_id: "TOP003", status: "absent", batch: "FSD-B1" },
    { user_id: "USR001", date: new Date("2020-10-30"), topic_id: "TOP004", status: "present", batch: "FSD-B1" },
    { user_id: "USR004", date: new Date("2020-10-30"), topic_id: "TOP004", status: "present", batch: "FSD-B1" }
  ],

  codekata: [
    { user_id: "USR001", problem_id: "CK001", problem_title: "Two Sum", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-18"), score: 100 },
    { user_id: "USR001", problem_id: "CK002", problem_title: "Reverse String", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-19"), score: 100 },
    { user_id: "USR001", problem_id: "CK003", problem_title: "Palindrome Check", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-20"), score: 100 },
    { user_id: "USR001", problem_id: "CK004", problem_title: "Valid Parentheses", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-22"), score: 100 },
    { user_id: "USR001", problem_id: "CK005", problem_title: "Merge Two Sorted Lists", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-24"), score: 100 },
    { user_id: "USR002", problem_id: "CK001", problem_title: "Two Sum", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-23"), score: 80 },
    { user_id: "USR002", problem_id: "CK002", problem_title: "Reverse String", difficulty: "Easy", solved: false, solved_at: null, score: 0 },
    { user_id: "USR002", problem_id: "CK006", problem_title: "Maximum Subarray", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-26"), score: 85 },
    { user_id: "USR004", problem_id: "CK001", problem_title: "Two Sum", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-17"), score: 100 },
    { user_id: "USR004", problem_id: "CK002", problem_title: "Reverse String", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-18"), score: 100 },
    { user_id: "USR004", problem_id: "CK003", problem_title: "Palindrome Check", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-21"), score: 95 },
    { user_id: "USR005", problem_id: "CK007", problem_title: "Climbing Stairs", difficulty: "Easy", solved: true, solved_at: new Date("2020-10-19"), score: 90 }
  ],

  company_drives: [
    {
      drive_id: "CD001", company_name: "TechCorp Solutions", position: "Software Developer",
      drive_date: new Date("2020-10-25"), package_offered: "6 LPA", status: "completed",
      participants: [
        { user_id: "USR001", appeared: true, result: "selected" },
        { user_id: "USR002", appeared: true, result: "rejected" },
        { user_id: "USR004", appeared: true, result: "selected" }
      ]
    },
    {
      drive_id: "CD002", company_name: "Innovation Labs", position: "Frontend Developer",
      drive_date: new Date("2020-10-28"), package_offered: "5.5 LPA", status: "completed",
      participants: [
        { user_id: "USR001", appeared: true, result: "pending" },
        { user_id: "USR004", appeared: true, result: "selected" },
        { user_id: "USR005", appeared: false, result: "not_appeared" }
      ]
    },
    {
      drive_id: "CD003", company_name: "DataTech Analytics", position: "Full Stack Developer",
      drive_date: new Date("2020-11-15"), package_offered: "7 LPA", status: "upcoming",
      participants: [
        { user_id: "USR001", appeared: false, result: "registered" },
        { user_id: "USR003", appeared: false, result: "registered" }
      ]
    }
  ],

  mentors: [
    {
      mentor_id: "MEN001", name: "Sarah Johnson", email: "sarah.johnson@zenclass.com",
      expertise: ["JavaScript", "React", "Node.js", "MongoDB"], mentees_count: 18,
      mentees: [
        { user_id: "USR001", status: "active" }, { user_id: "USR002", status: "active" },
        { user_id: "USR003", status: "active" }, { user_id: "USR004", status: "active" }
      ]
    },
    {
      mentor_id: "MEN002", name: "David Wilson", email: "david.wilson@zenclass.com",
      expertise: ["Java", "Spring Boot", "MySQL", "AWS"], mentees_count: 12,
      mentees: [{ user_id: "USR005", status: "active" }]
    },
    {
      mentor_id: "MEN003", name: "Emily Davis", email: "emily.davis@zenclass.com",
      expertise: ["Python", "Django", "React", "PostgreSQL"], mentees_count: 16,
      mentees: [{ user_id: "USR006", status: "active" }, { user_id: "USR007", status: "active" }]
    }
  ]
};

function isDateInOctober2020(date) {
  return date >= new Date("2020-10-01") && date < new Date("2020-11-01");
}

function isDateInRange(date, start, end) {
  return date >= start && date <= end;
}

console.log("=== ZEN CLASS PROGRAMME - MONGODB QUERY SIMULATION ===\n");

// 1. Find all topics and tasks taught in October 2020
console.log("1. Topics and Tasks taught in October 2020:");
console.log("-------------------------------------------");

console.log("\nTopics taught in October 2020:");
const topicsInOctober = sampleData.topics.filter(topic => isDateInOctober2020(topic.taught_date));
topicsInOctober.forEach(topic => {
  console.log(JSON.stringify({
    topic_id: topic.topic_id,
    title: topic.title,
    taught_date: topic.taught_date.toISOString(),
    mentor_id: topic.mentor_id,
    batch: topic.batch
  }, null, 2));
});

console.log("\nTasks assigned in October 2020:");
const tasksInOctober = sampleData.tasks.filter(task => isDateInOctober2020(task.assigned_date));
tasksInOctober.forEach(task => {
  console.log(JSON.stringify({
    task_id: task.task_id,
    title: task.title,
    assigned_date: task.assigned_date.toISOString(),
    due_date: task.due_date.toISOString(),
    topic_id: task.topic_id,
    batch: task.batch
  }, null, 2));
});

console.log("\n" + "=".repeat(80) + "\n");

// 2. Find company drives between 15 Oct 2020 and 31 Oct 2020
console.log("2. Company drives between 15 Oct 2020 and 31 Oct 2020:");
console.log("------------------------------------------------------");

const startDate = new Date("2020-10-15");
const endDate = new Date("2020-10-31");
const drivesInRange = sampleData.company_drives.filter(drive =>
  isDateInRange(drive.drive_date, startDate, endDate)
);

drivesInRange.forEach(drive => {
  console.log(JSON.stringify({
    drive_id: drive.drive_id,
    company_name: drive.company_name,
    position: drive.position,
    drive_date: drive.drive_date.toISOString(),
    package_offered: drive.package_offered,
    status: drive.status
  }, null, 2));
});

console.log("\n" + "=".repeat(80) + "\n");

// 3. Find company drives and students who appeared for placement
console.log("3. Company drives and students who appeared for placement:");
console.log("---------------------------------------------------------");

const appearedStudents = [];
sampleData.company_drives.forEach(drive => {
  drive.participants.forEach(participant => {
    if (participant.appeared) {
      const student = sampleData.users.find(user => user.user_id === participant.user_id);
      appearedStudents.push({
        drive_id: drive.drive_id,
        company_name: drive.company_name,
        position: drive.position,
        drive_date: drive.drive_date.toISOString(),
        package_offered: drive.package_offered,
        user_id: participant.user_id,
        student_name: student ? student.name : "Unknown",
        student_batch: student ? student.batch : "Unknown",
        result: participant.result
      });
    }
  });
});

// Sort by drive date and student name
appearedStudents.sort((a, b) => {
  if (a.drive_date !== b.drive_date) return new Date(a.drive_date) - new Date(b.drive_date);
  return a.student_name.localeCompare(b.student_name);
});

appearedStudents.forEach(record => {
  console.log(JSON.stringify(record, null, 2));
});

console.log("\n" + "=".repeat(80) + "\n");

// 4. Find number of problems solved by each user in CodeKata
console.log("4. Number of problems solved by each user in CodeKata:");
console.log("------------------------------------------------------");

const userProblems = {};
sampleData.codekata.forEach(problem => {
  if (problem.solved) {
    if (!userProblems[problem.user_id]) {
      userProblems[problem.user_id] = {
        problems_solved: 0,
        total_score: 0
      };
    }
    userProblems[problem.user_id].problems_solved++;
    userProblems[problem.user_id].total_score += problem.score;
  }
});

const codeKataResults = Object.entries(userProblems).map(([userId, stats]) => {
  const user = sampleData.users.find(u => u.user_id === userId);
  return {
    user_id: userId,
    student_name: user ? user.name : "Unknown",
    batch: user ? user.batch : "Unknown",
    problems_solved: stats.problems_solved,
    total_score: stats.total_score
  };
});

// Sort by problems solved descending
codeKataResults.sort((a, b) => b.problems_solved - a.problems_solved);

codeKataResults.forEach(result => {
  console.log(JSON.stringify(result, null, 2));
});

console.log("\n" + "=".repeat(80) + "\n");

// 5. Find mentors with more than 15 mentees
console.log("5. Mentors with mentee count more than 15:");
console.log("-----------------------------------------");

const mentorsWithMany = sampleData.mentors.filter(mentor => mentor.mentees_count > 15);
mentorsWithMany.forEach(mentor => {
  console.log(JSON.stringify({
    mentor_id: mentor.mentor_id,
    name: mentor.name,
    email: mentor.email,
    mentees_count: mentor.mentees_count,
    expertise: mentor.expertise
  }, null, 2));
});

console.log("\n" + "=".repeat(80) + "\n");

// 6. Find users who are absent and task not submitted between 15 Oct-31 Oct 2020
console.log("6. Users absent and task not submitted (15 Oct - 31 Oct 2020):");
console.log("-------------------------------------------------------------");

// Find users who were absent in the date range
const absentUsers = new Set();
sampleData.attendance.forEach(record => {
  if (record.status === "absent" &&
      isDateInRange(record.date, startDate, endDate)) {
    absentUsers.add(record.user_id);
  }
});

// Find users who didn't submit tasks in the date range
const nonSubmittedUsers = new Set();
sampleData.tasks.forEach(task => {
  if (isDateInRange(task.assigned_date, startDate, endDate)) {
    task.submissions.forEach(submission => {
      if (submission.status === "not_submitted") {
        nonSubmittedUsers.add(submission.user_id);
      }
    });
  }
});

// Find intersection - users who were both absent and didn't submit
const absentAndNonSubmitted = [...absentUsers].filter(userId => nonSubmittedUsers.has(userId));

console.log("Users who were absent AND didn't submit tasks:");
absentAndNonSubmitted.forEach(userId => {
  const user = sampleData.users.find(u => u.user_id === userId);

  // Count absent days
  const absentDays = sampleData.attendance.filter(record =>
    record.user_id === userId &&
    record.status === "absent" &&
    isDateInRange(record.date, startDate, endDate)
  ).length;

  // Count unsubmitted tasks
  let unsubmittedCount = 0;
  sampleData.tasks.forEach(task => {
    if (isDateInRange(task.assigned_date, startDate, endDate)) {
      const submission = task.submissions.find(s => s.user_id === userId);
      if (submission && submission.status === "not_submitted") {
        unsubmittedCount++;
      }
    }
  });

  console.log(JSON.stringify({
    user_id: userId,
    student_name: user ? user.name : "Unknown",
    batch: user ? user.batch : "Unknown",
    absent_days: absentDays,
    unsubmitted_tasks: unsubmittedCount
  }, null, 2));
});

console.log(`\nTotal number of users who were absent AND didn't submit tasks: ${absentAndNonSubmitted.length}`);
console.log(`User IDs: ${JSON.stringify(absentAndNonSubmitted)}`);

console.log("\n" + "=".repeat(80) + "\n");

// Additional Statistics
console.log("ADDITIONAL INSIGHTS:");
console.log("===================");

console.log("\n7. Student distribution by batch:");
const batchDistribution = {};
sampleData.users.forEach(user => {
  batchDistribution[user.batch] = (batchDistribution[user.batch] || 0) + 1;
});
console.log(JSON.stringify(batchDistribution, null, 2));

console.log("\n8. Overall attendance statistics:");
const attendanceStats = {};
sampleData.attendance.forEach(record => {
  attendanceStats[record.status] = (attendanceStats[record.status] || 0) + 1;
});
console.log(JSON.stringify(attendanceStats, null, 2));

console.log("\n9. Task submission statistics:");
const submissionStats = {};
sampleData.tasks.forEach(task => {
  task.submissions.forEach(submission => {
    submissionStats[submission.status] = (submissionStats[submission.status] || 0) + 1;
  });
});
console.log(JSON.stringify(submissionStats, null, 2));

console.log("\n10. Company drive placement results:");
const placementStats = {};
sampleData.company_drives.forEach(drive => {
  drive.participants.forEach(participant => {
    placementStats[participant.result] = (placementStats[participant.result] || 0) + 1;
  });
});
console.log(JSON.stringify(placementStats, null, 2));

console.log("\n=== END OF QUERY SIMULATION ===");
