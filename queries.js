// MongoDB Queries for Zen Class Programme

// Database: zen_class
// Collections: users, topics, tasks, attendance, codekata, company_drives, mentors

// Sample data insertion commands (run these first to populate the database)

// Insert sample users
db.users.insertMany([
  {
    user_id: "USR001",
    name: "John Doe",
    email: "john.doe@example.com",
    batch: "FSD-B1",
    enrollment_date: ISODate("2020-09-01"),
    status: "active"
  },
  {
    user_id: "USR002",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    batch: "FSD-B1",
    enrollment_date: ISODate("2020-09-01"),
    status: "active"
  },
  {
    user_id: "USR003",
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    batch: "FSD-B2",
    enrollment_date: ISODate("2020-09-01"),
    status: "active"
  }
]);

// Insert sample topics
db.topics.insertMany([
  {
    topic_id: "TOP001",
    title: "JavaScript Fundamentals",
    taught_date: ISODate("2020-10-15"),
    mentor_id: "MEN001",
    batch: "FSD-B1"
  },
  {
    topic_id: "TOP002",
    title: "React Components",
    taught_date: ISODate("2020-10-20"),
    mentor_id: "MEN001",
    batch: "FSD-B1"
  },
  {
    topic_id: "TOP003",
    title: "Node.js Basics",
    taught_date: ISODate("2020-11-05"),
    mentor_id: "MEN002",
    batch: "FSD-B1"
  }
]);

// Insert sample tasks
db.tasks.insertMany([
  {
    task_id: "TSK001",
    title: "JavaScript Functions Assignment",
    topic_id: "TOP001",
    assigned_date: ISODate("2020-10-16"),
    due_date: ISODate("2020-10-20"),
    batch: "FSD-B1",
    submissions: [
      {
        user_id: "USR001",
        submitted_at: ISODate("2020-10-19"),
        status: "submitted"
      },
      {
        user_id: "USR002",
        submitted_at: null,
        status: "not_submitted"
      }
    ]
  },
  {
    task_id: "TSK002",
    title: "React Component Task",
    topic_id: "TOP002",
    assigned_date: ISODate("2020-10-21"),
    due_date: ISODate("2020-10-25"),
    batch: "FSD-B1",
    submissions: [
      {
        user_id: "USR001",
        submitted_at: ISODate("2020-10-24"),
        status: "submitted"
      }
    ]
  }
]);

// Insert sample attendance
db.attendance.insertMany([
  {
    user_id: "USR001",
    date: ISODate("2020-10-15"),
    topic_id: "TOP001",
    status: "present"
  },
  {
    user_id: "USR002",
    date: ISODate("2020-10-15"),
    topic_id: "TOP001",
    status: "absent"
  },
  {
    user_id: "USR001",
    date: ISODate("2020-10-20"),
    topic_id: "TOP002",
    status: "present"
  },
  {
    user_id: "USR002",
    date: ISODate("2020-10-20"),
    topic_id: "TOP002",
    status: "absent"
  }
]);

// Insert sample codekata
db.codekata.insertMany([
  {
    user_id: "USR001",
    problem_id: "CK001",
    problem_title: "Two Sum",
    solved: true,
    solved_at: ISODate("2020-10-18")
  },
  {
    user_id: "USR001",
    problem_id: "CK002",
    problem_title: "Reverse String",
    solved: true,
    solved_at: ISODate("2020-10-19")
  },
  {
    user_id: "USR001",
    problem_id: "CK003",
    problem_title: "Palindrome Check",
    solved: true,
    solved_at: ISODate("2020-10-20")
  },
  {
    user_id: "USR002",
    problem_id: "CK001",
    problem_title: "Two Sum",
    solved: true,
    solved_at: ISODate("2020-10-22")
  },
  {
    user_id: "USR002",
    problem_id: "CK004",
    problem_title: "Array Sum",
    solved: false,
    solved_at: null
  }
]);

// Insert sample company drives
db.company_drives.insertMany([
  {
    drive_id: "CD001",
    company_name: "Tech Corp",
    position: "Software Developer",
    drive_date: ISODate("2020-10-25"),
    participants: [
      {
        user_id: "USR001",
        appeared: true,
        result: "selected"
      },
      {
        user_id: "USR002",
        appeared: true,
        result: "rejected"
      }
    ]
  },
  {
    drive_id: "CD002",
    company_name: "Innovation Labs",
    position: "Frontend Developer",
    drive_date: ISODate("2020-10-30"),
    participants: [
      {
        user_id: "USR001",
        appeared: true,
        result: "pending"
      }
    ]
  },
  {
    drive_id: "CD003",
    company_name: "StartupX",
    position: "Full Stack Developer",
    drive_date: ISODate("2020-11-15"),
    participants: [
      {
        user_id: "USR003",
        appeared: false,
        result: "not_appeared"
      }
    ]
  }
]);

// Insert sample mentors
db.mentors.insertMany([
  {
    mentor_id: "MEN001",
    name: "Sarah Johnson",
    mentees: [
      { user_id: "USR001", status: "active" },
      { user_id: "USR002", status: "active" },
      { user_id: "USR003", status: "active" },
      { user_id: "USR004", status: "active" },
      { user_id: "USR005", status: "active" },
      { user_id: "USR006", status: "active" },
      { user_id: "USR007", status: "active" },
      { user_id: "USR008", status: "active" },
      { user_id: "USR009", status: "active" },
      { user_id: "USR010", status: "active" },
      { user_id: "USR011", status: "active" },
      { user_id: "USR012", status: "active" },
      { user_id: "USR013", status: "active" },
      { user_id: "USR014", status: "active" },
      { user_id: "USR015", status: "active" },
      { user_id: "USR016", status: "active" },
      { user_id: "USR017", status: "active" },
      { user_id: "USR018", status: "active" }
    ],
    mentees_count: 18
  },
  {
    mentor_id: "MEN002",
    name: "David Wilson",
    mentees: [
      { user_id: "USR019", status: "active" },
      { user_id: "USR020", status: "active" }
    ],
    mentees_count: 10
  }
]);

// =============================================================================
// QUERY SOLUTIONS
// =============================================================================

print("=== ZEN CLASS PROGRAMME - MONGODB QUERIES ===\n");

// 1. Find all the topics and tasks which are taught in the month of October
print("1. Topics and Tasks taught in October 2020:");
print("-------------------------------------------");

// Topics taught in October
print("Topics in October:");
db.topics.find({
  taught_date: {
    $gte: ISODate("2020-10-01"),
    $lt: ISODate("2020-11-01")
  }
}, {
  topic_id: 1,
  title: 1,
  taught_date: 1,
  _id: 0
}).forEach(printjson);

// Tasks assigned in October
print("\nTasks assigned in October:");
db.tasks.find({
  assigned_date: {
    $gte: ISODate("2020-10-01"),
    $lt: ISODate("2020-11-01")
  }
}, {
  task_id: 1,
  title: 1,
  assigned_date: 1,
  topic_id: 1,
  _id: 0
}).forEach(printjson);

print("\n" + "=".repeat(60) + "\n");

// 2. Find all the company drives which appeared between 15 oct-2020 and 31-oct-2020
print("2. Company drives between 15 Oct 2020 and 31 Oct 2020:");
print("------------------------------------------------------");

db.company_drives.find({
  drive_date: {
    $gte: ISODate("2020-10-15"),
    $lte: ISODate("2020-10-31")
  }
}, {
  drive_id: 1,
  company_name: 1,
  position: 1,
  drive_date: 1,
  _id: 0
}).forEach(printjson);

print("\n" + "=".repeat(60) + "\n");

// 3. Find all the company drives and students who appeared for the placement
print("3. Company drives and students who appeared for placement:");
print("---------------------------------------------------------");

db.company_drives.aggregate([
  {
    $unwind: "$participants"
  },
  {
    $match: {
      "participants.appeared": true
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "participants.user_id",
      foreignField: "user_id",
      as: "student_info"
    }
  },
  {
    $project: {
      drive_id: 1,
      company_name: 1,
      position: 1,
      drive_date: 1,
      user_id: "$participants.user_id",
      student_name: { $arrayElemAt: ["$student_info.name", 0] },
      result: "$participants.result",
      _id: 0
    }
  }
]).forEach(printjson);

print("\n" + "=".repeat(60) + "\n");

// 4. Find the number of problems solved by each user in codekata
print("4. Number of problems solved by each user in Codekata:");
print("------------------------------------------------------");

db.codekata.aggregate([
  {
    $match: {
      solved: true
    }
  },
  {
    $group: {
      _id: "$user_id",
      problems_solved: { $sum: 1 }
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "user_id",
      as: "user_info"
    }
  },
  {
    $project: {
      user_id: "$_id",
      student_name: { $arrayElemAt: ["$user_info.name", 0] },
      problems_solved: 1,
      _id: 0
    }
  },
  {
    $sort: { problems_solved: -1 }
  }
]).forEach(printjson);

print("\n" + "=".repeat(60) + "\n");

// 5. Find all the mentors who have mentee count more than 15
print("5. Mentors with mentee count more than 15:");
print("-----------------------------------------");

db.mentors.find({
  mentees_count: { $gt: 15 }
}, {
  mentor_id: 1,
  name: 1,
  mentees_count: 1,
  _id: 0
}).forEach(printjson);

// Alternative approach using array size
print("\nAlternative query using array size:");
db.mentors.find({
  $expr: {
    $gt: [{ $size: "$mentees" }, 15]
  }
}, {
  mentor_id: 1,
  name: 1,
  mentees_count: { $size: "$mentees" },
  _id: 0
}).forEach(printjson);

print("\n" + "=".repeat(60) + "\n");

// 6. Find the number of users who are absent and task is not submitted between 15 oct-2020 and 31-oct-2020
print("6. Users absent and task not submitted (15 Oct - 31 Oct 2020):");
print("-------------------------------------------------------------");

db.attendance.aggregate([
  {
    $match: {
      date: {
        $gte: ISODate("2020-10-15"),
        $lte: ISODate("2020-10-31")
      },
      status: "absent"
    }
  },
  {
    $lookup: {
      from: "tasks",
      let: { attendance_date: "$date", user_id: "$user_id" },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $gte: ["$$attendance_date", "$assigned_date"] },
                { $lte: ["$$attendance_date", "$due_date"] }
              ]
            }
          }
        },
        {
          $unwind: "$submissions"
        },
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ["$submissions.user_id", "$$user_id"] },
                { $eq: ["$submissions.status", "not_submitted"] }
              ]
            }
          }
        }
      ],
      as: "unsubmitted_tasks"
    }
  },
  {
    $match: {
      unsubmitted_tasks: { $ne: [] }
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "user_id",
      as: "user_info"
    }
  },
  {
    $project: {
      user_id: 1,
      student_name: { $arrayElemAt: ["$user_info.name", 0] },
      absent_date: "$date",
      unsubmitted_task_count: { $size: "$unsubmitted_tasks" },
      _id: 0
    }
  },
  {
    $group: {
      _id: "$user_id",
      student_name: { $first: "$student_name" },
      absent_days: { $sum: 1 },
      total_unsubmitted_tasks: { $sum: "$unsubmitted_task_count" }
    }
  },
  {
    $project: {
      user_id: "$_id",
      student_name: 1,
      absent_days: 1,
      total_unsubmitted_tasks: 1,
      _id: 0
    }
  }
]).forEach(printjson);

// Simpler approach - Count unique users who were absent and didn't submit tasks
print("\nTotal count of such users:");
var absentUsers = db.attendance.aggregate([
  {
    $match: {
      date: {
        $gte: ISODate("2020-10-15"),
        $lte: ISODate("2020-10-31")
      },
      status: "absent"
    }
  },
  {
    $group: {
      _id: "$user_id"
    }
  }
]).toArray();

var unsubmittedUsers = db.tasks.aggregate([
  {
    $match: {
      assigned_date: {
        $gte: ISODate("2020-10-15"),
        $lte: ISODate("2020-10-31")
      }
    }
  },
  {
    $unwind: "$submissions"
  },
  {
    $match: {
      "submissions.status": "not_submitted"
    }
  },
  {
    $group: {
      _id: "$submissions.user_id"
    }
  }
]).toArray();

var absentUserIds = absentUsers.map(u => u._id);
var unsubmittedUserIds = unsubmittedUsers.map(u => u._id);

// Find intersection
var intersection = absentUserIds.filter(userId => unsubmittedUserIds.includes(userId));

print("Total number of users who were absent AND didn't submit tasks: " + intersection.length);
print("User IDs: " + JSON.stringify(intersection));

print("\n" + "=".repeat(60) + "\n");

// Additional useful queries for better insights

print("ADDITIONAL INSIGHTS:");
print("===================");

// Total students per batch
print("\nTotal students per batch:");
db.users.aggregate([
  {
    $group: {
      _id: "$batch",
      total_students: { $sum: 1 }
    }
  }
]).forEach(printjson);

// Attendance summary
print("\nAttendance summary:");
db.attendance.aggregate([
  {
    $group: {
      _id: "$status",
      count: { $sum: 1 }
    }
  }
]).forEach(printjson);

// Task submission summary
print("\nTask submission summary:");
db.tasks.aggregate([
  {
    $unwind: "$submissions"
  },
  {
    $group: {
      _id: "$submissions.status",
      count: { $sum: 1 }
    }
  }
]).forEach(printjson);

// Company drive success rate
print("\nCompany drive placement results:");
db.company_drives.aggregate([
  {
    $unwind: "$participants"
  },
  {
    $group: {
      _id: "$participants.result",
      count: { $sum: 1 }
    }
  }
]).forEach(printjson);

print("\n=== END OF QUERIES ===");
