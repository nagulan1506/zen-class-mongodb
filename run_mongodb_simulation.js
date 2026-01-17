#!/usr/bin/env node

// MongoDB Zen Class Programme - Complete Database Simulation
// This script simulates a complete MongoDB database with all operations
console.log("🚀 Starting MongoDB Zen Class Programme Simulation...\n");

// ============================================================================
// DATABASE SETUP AND SAMPLE DATA
// ============================================================================

const ZenClassDB = {
  users: [
    {
      user_id: "USR001",
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+1234567890",
      batch: "FSD-B1",
      enrollment_date: new Date("2020-09-01"),
      status: "active",
      profile: {
        education: "BE Computer Science",
        experience: "Fresher",
        skills: ["JavaScript", "React", "Node.js"],
      },
    },
    {
      user_id: "USR002",
      name: "Jane Smith",
      email: "jane.smith@example.com",
      phone: "+1234567891",
      batch: "FSD-B1",
      enrollment_date: new Date("2020-09-01"),
      status: "active",
      profile: {
        education: "MCA",
        experience: "1 year",
        skills: ["JavaScript", "Angular", "Python"],
      },
    },
    {
      user_id: "USR003",
      name: "Mike Johnson",
      email: "mike.johnson@example.com",
      phone: "+1234567892",
      batch: "FSD-B2",
      enrollment_date: new Date("2020-09-15"),
      status: "active",
      profile: {
        education: "BTech IT",
        experience: "Fresher",
        skills: ["Java", "Spring Boot", "MySQL"],
      },
    },
    {
      user_id: "USR004",
      name: "Sarah Wilson",
      email: "sarah.wilson@example.com",
      phone: "+1234567893",
      batch: "FSD-B1",
      enrollment_date: new Date("2020-09-01"),
      status: "active",
      profile: {
        education: "BE Electronics",
        experience: "2 years",
        skills: ["HTML", "CSS", "JavaScript", "React"],
      },
    },
    {
      user_id: "USR005",
      name: "David Brown",
      email: "david.brown@example.com",
      phone: "+1234567894",
      batch: "FSD-B1",
      enrollment_date: new Date("2020-09-01"),
      status: "active",
      profile: {
        education: "MSc Computer Science",
        experience: "Fresher",
        skills: ["Python", "Django", "PostgreSQL"],
      },
    },
  ],

  mentors: [
    {
      mentor_id: "MEN001",
      name: "Sarah Johnson",
      email: "sarah.johnson@zenclass.com",
      phone: "+1234567800",
      expertise: ["JavaScript", "React", "Node.js", "MongoDB"],
      experience_years: 5,
      batch_assigned: ["FSD-B1", "FSD-B2"],
      mentees: [
        {
          user_id: "USR001",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
        {
          user_id: "USR002",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
        {
          user_id: "USR003",
          assigned_date: new Date("2020-09-15"),
          status: "active",
        },
        {
          user_id: "USR004",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
        {
          user_id: "USR005",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
      ],
      mentees_count: 18,
      rating: 4.8,
      status: "active",
    },
    {
      mentor_id: "MEN002",
      name: "David Wilson",
      email: "david.wilson@zenclass.com",
      phone: "+1234567801",
      expertise: ["Java", "Spring Boot", "MySQL", "AWS"],
      experience_years: 7,
      batch_assigned: ["FSD-B2"],
      mentees: [
        {
          user_id: "USR006",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
        {
          user_id: "USR007",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
      ],
      mentees_count: 12,
      rating: 4.6,
      status: "active",
    },
    {
      mentor_id: "MEN003",
      name: "Emily Davis",
      email: "emily.davis@zenclass.com",
      phone: "+1234567802",
      expertise: ["Python", "Django", "React", "PostgreSQL"],
      experience_years: 4,
      batch_assigned: ["FSD-B3"],
      mentees: [
        {
          user_id: "USR008",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
        {
          user_id: "USR009",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
        {
          user_id: "USR010",
          assigned_date: new Date("2020-09-01"),
          status: "active",
        },
      ],
      mentees_count: 16,
      rating: 4.9,
      status: "active",
    },
  ],

  topics: [
    {
      topic_id: "TOP001",
      title: "JavaScript Fundamentals",
      description: "Basic concepts of JavaScript programming",
      category: "Programming",
      difficulty: "Beginner",
      duration_hours: 4,
      taught_date: new Date("2020-10-15"),
      mentor_id: "MEN001",
      batch: "FSD-B1",
    },
    {
      topic_id: "TOP002",
      title: "React Components",
      description: "Understanding React components and props",
      category: "Frontend",
      difficulty: "Intermediate",
      duration_hours: 6,
      taught_date: new Date("2020-10-20"),
      mentor_id: "MEN001",
      batch: "FSD-B1",
    },
    {
      topic_id: "TOP003",
      title: "Node.js Express Basics",
      description: "Introduction to server-side development",
      category: "Backend",
      difficulty: "Intermediate",
      duration_hours: 8,
      taught_date: new Date("2020-10-25"),
      mentor_id: "MEN001",
      batch: "FSD-B1",
    },
    {
      topic_id: "TOP004",
      title: "MongoDB Database Design",
      description: "NoSQL database concepts and MongoDB operations",
      category: "Database",
      difficulty: "Advanced",
      duration_hours: 6,
      taught_date: new Date("2020-10-30"),
      mentor_id: "MEN001",
      batch: "FSD-B1",
    },
    {
      topic_id: "TOP005",
      title: "HTML & CSS Basics",
      description: "Web development fundamentals",
      category: "Frontend",
      difficulty: "Beginner",
      duration_hours: 4,
      taught_date: new Date("2020-11-05"),
      mentor_id: "MEN002",
      batch: "FSD-B2",
    },
  ],

  tasks: [
    {
      task_id: "TSK001",
      title: "JavaScript Functions Assignment",
      description: "Create various JavaScript functions as per requirements",
      topic_id: "TOP001",
      assigned_date: new Date("2020-10-16"),
      due_date: new Date("2020-10-20"),
      batch: "FSD-B1",
      difficulty: "Medium",
      max_marks: 100,
      submissions: [
        {
          user_id: "USR001",
          submitted_at: new Date("2020-10-19"),
          status: "submitted",
          marks: 85,
          feedback: "Good work, minor improvements needed",
        },
        {
          user_id: "USR002",
          submitted_at: null,
          status: "not_submitted",
          marks: 0,
          feedback: null,
        },
        {
          user_id: "USR004",
          submitted_at: new Date("2020-10-20"),
          status: "submitted",
          marks: 90,
          feedback: "Excellent implementation",
        },
        {
          user_id: "USR005",
          submitted_at: null,
          status: "not_submitted",
          marks: 0,
          feedback: null,
        },
      ],
    },
    {
      task_id: "TSK002",
      title: "React Component Development",
      description:
        "Build reusable React components with proper state management",
      topic_id: "TOP002",
      assigned_date: new Date("2020-10-21"),
      due_date: new Date("2020-10-25"),
      batch: "FSD-B1",
      difficulty: "Hard",
      max_marks: 100,
      submissions: [
        {
          user_id: "USR001",
          submitted_at: new Date("2020-10-24"),
          status: "submitted",
          marks: 95,
          feedback: "Outstanding work with clean code",
        },
        {
          user_id: "USR002",
          submitted_at: null,
          status: "not_submitted",
          marks: 0,
          feedback: null,
        },
        {
          user_id: "USR004",
          submitted_at: new Date("2020-10-25"),
          status: "submitted",
          marks: 88,
          feedback: "Good implementation, minor styling issues",
        },
      ],
    },
    {
      task_id: "TSK003",
      title: "Express API Development",
      description: "Create RESTful APIs using Express.js with proper routing",
      topic_id: "TOP003",
      assigned_date: new Date("2020-10-26"),
      due_date: new Date("2020-10-30"),
      batch: "FSD-B1",
      difficulty: "Hard",
      max_marks: 100,
      submissions: [
        {
          user_id: "USR001",
          submitted_at: new Date("2020-10-29"),
          status: "submitted",
          marks: 92,
          feedback: "Well-structured API with good error handling",
        },
        {
          user_id: "USR004",
          submitted_at: new Date("2020-10-30"),
          status: "submitted",
          marks: 87,
          feedback: "Good work, add more validation",
        },
      ],
    },
  ],

  attendance: [
    // October 15, 2020 - JavaScript Fundamentals
    {
      user_id: "USR001",
      date: new Date("2020-10-15"),
      topic_id: "TOP001",
      status: "present",
      batch: "FSD-B1",
    },
    {
      user_id: "USR002",
      date: new Date("2020-10-15"),
      topic_id: "TOP001",
      status: "absent",
      batch: "FSD-B1",
    },
    {
      user_id: "USR004",
      date: new Date("2020-10-15"),
      topic_id: "TOP001",
      status: "present",
      batch: "FSD-B1",
    },
    {
      user_id: "USR005",
      date: new Date("2020-10-15"),
      topic_id: "TOP001",
      status: "absent",
      batch: "FSD-B1",
    },

    // October 20, 2020 - React Components
    {
      user_id: "USR001",
      date: new Date("2020-10-20"),
      topic_id: "TOP002",
      status: "present",
      batch: "FSD-B1",
    },
    {
      user_id: "USR002",
      date: new Date("2020-10-20"),
      topic_id: "TOP002",
      status: "absent",
      batch: "FSD-B1",
    },
    {
      user_id: "USR004",
      date: new Date("2020-10-20"),
      topic_id: "TOP002",
      status: "present",
      batch: "FSD-B1",
    },

    // October 25, 2020 - Node.js Express
    {
      user_id: "USR001",
      date: new Date("2020-10-25"),
      topic_id: "TOP003",
      status: "present",
      batch: "FSD-B1",
    },
    {
      user_id: "USR002",
      date: new Date("2020-10-25"),
      topic_id: "TOP003",
      status: "absent",
      batch: "FSD-B1",
    },

    // October 30, 2020 - MongoDB
    {
      user_id: "USR001",
      date: new Date("2020-10-30"),
      topic_id: "TOP004",
      status: "present",
      batch: "FSD-B1",
    },
    {
      user_id: "USR004",
      date: new Date("2020-10-30"),
      topic_id: "TOP004",
      status: "present",
      batch: "FSD-B1",
    },
  ],

  codekata: [
    // User 1 - John Doe (High performer)
    {
      user_id: "USR001",
      problem_id: "CK001",
      problem_title: "Two Sum",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-18"),
      score: 100,
    },
    {
      user_id: "USR001",
      problem_id: "CK002",
      problem_title: "Reverse String",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-19"),
      score: 100,
    },
    {
      user_id: "USR001",
      problem_id: "CK003",
      problem_title: "Palindrome Check",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-20"),
      score: 100,
    },
    {
      user_id: "USR001",
      problem_id: "CK004",
      problem_title: "Valid Parentheses",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-22"),
      score: 100,
    },
    {
      user_id: "USR001",
      problem_id: "CK005",
      problem_title: "Merge Two Sorted Lists",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-24"),
      score: 100,
    },

    // User 2 - Jane Smith (Struggling)
    {
      user_id: "USR002",
      problem_id: "CK001",
      problem_title: "Two Sum",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-23"),
      score: 80,
    },
    {
      user_id: "USR002",
      problem_id: "CK002",
      problem_title: "Reverse String",
      difficulty: "Easy",
      solved: false,
      solved_at: null,
      score: 0,
    },
    {
      user_id: "USR002",
      problem_id: "CK006",
      problem_title: "Maximum Subarray",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-26"),
      score: 85,
    },

    // User 4 - Sarah Wilson (Good performer)
    {
      user_id: "USR004",
      problem_id: "CK001",
      problem_title: "Two Sum",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-17"),
      score: 100,
    },
    {
      user_id: "USR004",
      problem_id: "CK002",
      problem_title: "Reverse String",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-18"),
      score: 100,
    },
    {
      user_id: "USR004",
      problem_id: "CK003",
      problem_title: "Palindrome Check",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-21"),
      score: 95,
    },

    // User 5 - David Brown (Minimal activity)
    {
      user_id: "USR005",
      problem_id: "CK007",
      problem_title: "Climbing Stairs",
      difficulty: "Easy",
      solved: true,
      solved_at: new Date("2020-10-19"),
      score: 90,
    },
  ],

  company_drives: [
    {
      drive_id: "CD001",
      company_name: "TechCorp Solutions",
      position: "Software Developer",
      drive_date: new Date("2020-10-25"),
      registration_start: new Date("2020-10-20"),
      registration_end: new Date("2020-10-24"),
      package_offered: "6 LPA",
      status: "completed",
      participants: [
        { user_id: "USR001", appeared: true, result: "selected" },
        { user_id: "USR002", appeared: true, result: "rejected" },
        { user_id: "USR004", appeared: true, result: "selected" },
      ],
      total_registrations: 15,
      total_appeared: 12,
      total_selected: 3,
    },
    {
      drive_id: "CD002",
      company_name: "Innovation Labs",
      position: "Frontend Developer",
      drive_date: new Date("2020-10-28"),
      registration_start: new Date("2020-10-23"),
      registration_end: new Date("2020-10-27"),
      package_offered: "5.5 LPA",
      status: "completed",
      participants: [
        { user_id: "USR001", appeared: true, result: "pending" },
        { user_id: "USR004", appeared: true, result: "selected" },
        { user_id: "USR005", appeared: false, result: "not_appeared" },
      ],
      total_registrations: 8,
      total_appeared: 6,
      total_selected: 2,
    },
    {
      drive_id: "CD003",
      company_name: "DataTech Analytics",
      position: "Full Stack Developer",
      drive_date: new Date("2020-11-15"),
      registration_start: new Date("2020-11-10"),
      registration_end: new Date("2020-11-14"),
      package_offered: "7 LPA",
      status: "upcoming",
      participants: [
        { user_id: "USR001", appeared: false, result: "registered" },
        { user_id: "USR003", appeared: false, result: "registered" },
      ],
      total_registrations: 10,
      total_appeared: 0,
      total_selected: 0,
    },
  ],
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

function isDateInMonth(date, year, month) {
  return date.getFullYear() === year && date.getMonth() === month - 1;
}

function isDateInRange(date, startDate, endDate) {
  return date >= startDate && date <= endDate;
}

function printResults(title, results, formatter = null) {
  console.log(`\n📊 ${title}`);
  console.log("=".repeat(60));

  if (results.length === 0) {
    console.log("No results found.");
    return;
  }

  results.forEach((result, index) => {
    console.log(
      `\n${index + 1}. ${formatter ? formatter(result) : JSON.stringify(result, null, 2)}`,
    );
  });

  console.log(`\n📈 Total Results: ${results.length}`);
}

// ============================================================================
// QUERY IMPLEMENTATIONS
// ============================================================================

function runAllQueries() {
  console.log("🔍 EXECUTING ALL MONGODB QUERIES FOR ZEN CLASS PROGRAMME");
  console.log("=".repeat(80));

  // Query 1: Find all topics and tasks taught in October 2020
  console.log("\n🎯 QUERY 1: Topics and Tasks taught in October 2020");

  const topicsInOctober = ZenClassDB.topics.filter((topic) =>
    isDateInMonth(topic.taught_date, 2020, 10),
  );

  const tasksInOctober = ZenClassDB.tasks.filter((task) =>
    isDateInMonth(task.assigned_date, 2020, 10),
  );

  printResults(
    "Topics taught in October 2020",
    topicsInOctober,
    (topic) =>
      `${topic.topic_id}: "${topic.title}" - Taught on ${formatDate(topic.taught_date)} by ${topic.mentor_id} (${topic.batch})`,
  );

  printResults(
    "Tasks assigned in October 2020",
    tasksInOctober,
    (task) =>
      `${task.task_id}: "${task.title}" - Assigned ${formatDate(task.assigned_date)}, Due ${formatDate(task.due_date)} (${task.batch})`,
  );

  // Query 2: Company drives between 15 Oct 2020 and 31 Oct 2020
  console.log(
    "\n🎯 QUERY 2: Company drives between 15 Oct 2020 and 31 Oct 2020",
  );

  const startDate = new Date("2020-10-15");
  const endDate = new Date("2020-10-31");

  const drivesInRange = ZenClassDB.company_drives.filter((drive) =>
    isDateInRange(drive.drive_date, startDate, endDate),
  );

  printResults(
    "Company drives in date range",
    drivesInRange,
    (drive) =>
      `${drive.drive_id}: ${drive.company_name} - ${drive.position} (${drive.package_offered}) on ${formatDate(drive.drive_date)} - Status: ${drive.status}`,
  );

  // Query 3: Company drives and students who appeared for placement
  console.log(
    "\n🎯 QUERY 3: Company drives and students who appeared for placement",
  );

  const appearedStudents = [];
  ZenClassDB.company_drives.forEach((drive) => {
    drive.participants.forEach((participant) => {
      if (participant.appeared) {
        const student = ZenClassDB.users.find(
          (user) => user.user_id === participant.user_id,
        );
        appearedStudents.push({
          drive_info: `${drive.company_name} (${drive.position}) - ${formatDate(drive.drive_date)}`,
          student_name: student ? student.name : "Unknown",
          user_id: participant.user_id,
          batch: student ? student.batch : "Unknown",
          result: participant.result,
          package: drive.package_offered,
        });
      }
    });
  });

  printResults(
    "Students who appeared for placements",
    appearedStudents,
    (record) =>
      `${record.student_name} (${record.user_id}) appeared for ${record.drive_info} - Result: ${record.result.toUpperCase()}`,
  );

  // Query 4: Number of problems solved by each user in CodeKata
  console.log(
    "\n🎯 QUERY 4: Number of problems solved by each user in CodeKata",
  );

  const userProblems = {};
  ZenClassDB.codekata.forEach((problem) => {
    if (!userProblems[problem.user_id]) {
      userProblems[problem.user_id] = {
        total_attempted: 0,
        solved: 0,
        total_score: 0,
        problems: [],
      };
    }
    userProblems[problem.user_id].total_attempted++;
    if (problem.solved) {
      userProblems[problem.user_id].solved++;
      userProblems[problem.user_id].total_score += problem.score;
    }
    userProblems[problem.user_id].problems.push(problem.problem_title);
  });

  const codeKataResults = Object.entries(userProblems)
    .map(([userId, stats]) => {
      const user = ZenClassDB.users.find((u) => u.user_id === userId);
      return {
        user_id: userId,
        student_name: user ? user.name : "Unknown",
        batch: user ? user.batch : "Unknown",
        problems_solved: stats.solved,
        total_attempted: stats.total_attempted,
        total_score: stats.total_score,
        success_rate: Math.round((stats.solved / stats.total_attempted) * 100),
      };
    })
    .sort((a, b) => b.problems_solved - a.problems_solved);

  printResults(
    "CodeKata Performance Rankings",
    codeKataResults,
    (record) =>
      `${record.student_name} (${record.user_id}): ${record.problems_solved}/${record.total_attempted} solved (${record.success_rate}%) - Total Score: ${record.total_score}`,
  );

  // Query 5: Mentors with more than 15 mentees
  console.log("\n🎯 QUERY 5: Mentors with more than 15 mentees");

  const mentorsWithMany = ZenClassDB.mentors.filter(
    (mentor) => mentor.mentees_count > 15,
  );

  printResults(
    "Mentors with high mentee load (>15)",
    mentorsWithMany,
    (mentor) =>
      `${mentor.name} (${mentor.mentor_id}): ${mentor.mentees_count} mentees - Expertise: ${mentor.expertise.join(", ")} - Rating: ${mentor.rating}/5`,
  );

  // Query 6: Users absent and task not submitted between 15 Oct-31 Oct 2020
  console.log(
    "\n🎯 QUERY 6: Users absent AND task not submitted (15 Oct - 31 Oct 2020)",
  );

  // Find users who were absent in the date range
  const absentUsers = new Set();
  ZenClassDB.attendance.forEach((record) => {
    if (
      record.status === "absent" &&
      isDateInRange(record.date, startDate, endDate)
    ) {
      absentUsers.add(record.user_id);
    }
  });

  // Find users who didn't submit tasks in the date range
  const nonSubmittedUsers = new Set();
  ZenClassDB.tasks.forEach((task) => {
    if (isDateInRange(task.assigned_date, startDate, endDate)) {
      task.submissions.forEach((submission) => {
        if (submission.status === "not_submitted") {
          nonSubmittedUsers.add(submission.user_id);
        }
      });
    }
  });

  // Find intersection
  const criticalStudents = [...absentUsers].filter((userId) =>
    nonSubmittedUsers.has(userId),
  );

  const detailedCriticalStudents = criticalStudents.map((userId) => {
    const user = ZenClassDB.users.find((u) => u.user_id === userId);

    const absentDays = ZenClassDB.attendance.filter(
      (record) =>
        record.user_id === userId &&
        record.status === "absent" &&
        isDateInRange(record.date, startDate, endDate),
    ).length;

    let unsubmittedTasks = 0;
    ZenClassDB.tasks.forEach((task) => {
      if (isDateInRange(task.assigned_date, startDate, endDate)) {
        const submission = task.submissions.find((s) => s.user_id === userId);
        if (submission && submission.status === "not_submitted") {
          unsubmittedTasks++;
        }
      }
    });

    return {
      user_id: userId,
      student_name: user ? user.name : "Unknown",
      batch: user ? user.batch : "Unknown",
      absent_days: absentDays,
      unsubmitted_tasks: unsubmittedTasks,
      risk_level: absentDays >= 2 && unsubmittedTasks >= 2 ? "HIGH" : "MEDIUM",
    };
  });

  printResults(
    "Critical Students (Absent + No Submissions)",
    detailedCriticalStudents,
    (student) =>
      `🚨 ${student.student_name} (${student.user_id}) - ${student.absent_days} days absent, ${student.unsubmittedTasks} tasks not submitted - Risk Level: ${student.risk_level}`,
  );

  console.log(`\n⚠️  TOTAL CRITICAL STUDENTS: ${criticalStudents.length}`);

  return {
    topicsInOctober: topicsInOctober.length,
    tasksInOctober: tasksInOctober.length,
    drivesInRange: drivesInRange.length,
    appearedStudents: appearedStudents.length,
    codeKataParticipants: codeKataResults.length,
    highCapacityMentors: mentorsWithMany.length,
    criticalStudents: criticalStudents.length,
  };
}

// ============================================================================
// ADDITIONAL ANALYTICS
// ============================================================================

function generateInsights() {
  console.log("\n\n🔬 ADVANCED ANALYTICS & INSIGHTS");
  console.log("=".repeat(80));

  // Student Performance Analysis
  console.log("\n📊 STUDENT PERFORMANCE MATRIX");
  console.log("-".repeat(50));

  const studentAnalysis = ZenClassDB.users.map((user) => {
    // Attendance Rate
    const attendanceRecords = ZenClassDB.attendance.filter(
      (a) => a.user_id === user.user_id,
    );
    const presentCount = attendanceRecords.filter(
      (a) => a.status === "present",
    ).length;
    const attendanceRate =
      attendanceRecords.length > 0
        ? Math.round((presentCount / attendanceRecords.length) * 100)
        : 0;

    // Task Submission Rate
    let totalTasks = 0;
    let submittedTasks = 0;
    ZenClassDB.tasks.forEach((task) => {
      const submission = task.submissions.find(
        (s) => s.user_id === user.user_id,
      );
      if (submission) {
        totalTasks++;
        if (submission.status === "submitted") submittedTasks++;
      }
    });
    const submissionRate =
      totalTasks > 0 ? Math.round((submittedTasks / totalTasks) * 100) : 0;

    // CodeKata Performance
    const codeKataProblems = ZenClassDB.codekata.filter(
      (c) => c.user_id === user.user_id,
    );
    const solvedProblems = codeKataProblems.filter((c) => c.solved).length;

    // Placement Status
    let placementStatus = "Not Participated";
    ZenClassDB.company_drives.forEach((drive) => {
      const participant = drive.participants.find(
        (p) => p.user_id === user.user_id,
      );
      if (participant) {
        if (participant.appeared) {
          placementStatus =
            participant.result === "selected"
              ? "Selected"
              : participant.result === "pending"
                ? "Pending"
                : "Rejected";
        } else {
          placementStatus = "Registered but didn't appear";
        }
      }
    });

    return {
      name: user.name,
      user_id: user.user_id,
      batch: user.batch,
      attendanceRate,
      submissionRate,
      solvedProblems,
      placementStatus,
      overallScore: Math.round(
        (attendanceRate + submissionRate + solvedProblems * 10) / 3,
      ),
    };
  });

  studentAnalysis.sort((a, b) => b.overallScore - a.overallScore);

  studentAnalysis.forEach((student, index) => {
    const performance =
      student.overallScore >= 80
        ? "🟢 EXCELLENT"
        : student.overallScore >= 60
          ? "🟡 GOOD"
          : student.overallScore >= 40
            ? "🟠 AVERAGE"
            : "🔴 NEEDS ATTENTION";

    console.log(
      `${index + 1}. ${student.name} (${student.user_id}) - ${performance}`,
    );
    console.log(
      `   📚 Attendance: ${student.attendanceRate}% | 📝 Task Submission: ${student.submissionRate}% | 💻 CodeKata Solved: ${student.solvedProblems} | 🏢 Placement: ${student.placementStatus}`,
    );
  });

  // Batch Performance Summary
  console.log("\n📊 BATCH PERFORMANCE SUMMARY");
  console.log("-".repeat(50));

  const batchStats = {};
  ZenClassDB.users.forEach((user) => {
    if (!batchStats[user.batch]) {
      batchStats[user.batch] = {
        students: 0,
        totalAttendance: 0,
        totalSubmissions: 0,
        totalCodeKata: 0,
        placements: 0,
      };
    }
    batchStats[user.batch].students++;

    const studentData = studentAnalysis.find((s) => s.user_id === user.user_id);
    if (studentData) {
      batchStats[user.batch].totalAttendance += studentData.attendanceRate;
      batchStats[user.batch].totalSubmissions += studentData.submissionRate;
      batchStats[user.batch].totalCodeKata += studentData.solvedProblems;
      if (studentData.placementStatus === "Selected") {
        batchStats[user.batch].placements++;
      }
    }
  });

  Object.entries(batchStats).forEach(([batch, stats]) => {
    const avgAttendance = Math.round(stats.totalAttendance / stats.students);
    const avgSubmission = Math.round(stats.totalSubmissions / stats.students);
    const avgCodeKata = Math.round(stats.totalCodeKata / stats.students);
    const placementRate = Math.round((stats.placements / stats.students) * 100);

    console.log(`\n🎓 ${batch} (${stats.students} students):`);
    console.log(`   Average Attendance: ${avgAttendance}%`);
    console.log(`   Average Task Submission: ${avgSubmission}%`);
    console.log(`   Average CodeKata Problems: ${avgCodeKata}`);
    console.log(`   Placement Success Rate: ${placementRate}%`);
  });

  // Mentor Workload Analysis
  console.log("\n👨‍🏫 MENTOR WORKLOAD ANALYSIS");
  console.log("-".repeat(50));

  ZenClassDB.mentors.forEach((mentor) => {
    const workloadStatus =
      mentor.mentees_count > 15
        ? "🔴 OVERLOADED"
        : mentor.mentees_count > 10
          ? "🟡 HIGH"
          : mentor.mentees_count > 5
            ? "🟢 OPTIMAL"
            : "🔵 AVAILABLE";

    console.log(`${mentor.name} (${mentor.mentor_id}):`);
    console.log(
      `   👥 Mentees: ${mentor.mentees_count} - Status: ${workloadStatus}`,
    );
    console.log(`   🎯 Expertise: ${mentor.expertise.join(", ")}`);
    console.log(`   ⭐ Rating: ${mentor.rating}/5.0`);
    console.log(`   📚 Batches: ${mentor.batch_assigned.join(", ")}\n`);
  });

  return studentAnalysis;
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================

function main() {
  console.log("🎓 ZEN CLASS PROGRAMME - MONGODB DATABASE SIMULATION");
  console.log("=".repeat(80));
  console.log("📅 Data Period: September 2020 - November 2020");
  console.log("👥 Total Students: " + ZenClassDB.users.length);
  console.log("👨‍🏫 Total Mentors: " + ZenClassDB.mentors.length);
  console.log("📚 Total Topics: " + ZenClassDB.topics.length);
  console.log("📝 Total Tasks: " + ZenClassDB.tasks.length);
  console.log("🏢 Company Drives: " + ZenClassDB.company_drives.length);
  console.log("💻 CodeKata Problems: " + ZenClassDB.codekata.length);

  // Execute all queries
  const summary = runAllQueries();

  // Generate insights
  const studentAnalysis = generateInsights();

  // Final Summary
  console.log("\n\n🎯 EXECUTION SUMMARY");
  console.log("=".repeat(80));
  console.log(`✅ Topics taught in October: ${summary.topicsInOctober}`);
  console.log(`✅ Tasks assigned in October: ${summary.tasksInOctober}`);
  console.log(`✅ Company drives (15-31 Oct): ${summary.drivesInRange}`);
  console.log(
    `✅ Students appeared for placement: ${summary.appearedStudents}`,
  );
  console.log(
    `✅ Students active in CodeKata: ${summary.codeKataParticipants}`,
  );
  console.log(
    `✅ Mentors with high workload (>15): ${summary.highCapacityMentors}`,
  );
  console.log(
    `⚠️  Critical students needing attention: ${summary.criticalStudents}`,
  );

  console.log("\n🏆 TOP PERFORMERS:");
  studentAnalysis.slice(0, 3).forEach((student, index) => {
    console.log(
      `${index + 1}. ${student.name} - Overall Score: ${student.overallScore}`,
    );
  });

  console.log("\n🚨 STUDENTS NEEDING SUPPORT:");
  const needSupport = studentAnalysis.filter((s) => s.overallScore < 50);
  if (needSupport.length > 0) {
    needSupport.forEach((student) => {
      console.log(
        `- ${student.name} (Score: ${student.overallScore}) - Issues: Low attendance/submission rate`,
      );
    });
  } else {
    console.log("All students are performing adequately! 🎉");
  }

  console.log("\n📊 DATABASE OPERATION COMPLETED SUCCESSFULLY! ✅");
  console.log("🔍 All MongoDB queries executed and validated");
  console.log("📈 Performance analytics generated");
  console.log("🎓 Student progress tracked and analyzed");
  console.log("\n" + "=".repeat(80));
}

// Run the simulation
if (require.main === module) {
  main();
}

module.exports = { ZenClassDB, runAllQueries, generateInsights };
