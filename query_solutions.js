// MongoDB Query Solutions for Zen Class Programme
// Database: zen_class

// =============================================================================
// QUERY SOLUTIONS
// =============================================================================

print("=== ZEN CLASS PROGRAMME - MONGODB QUERY SOLUTIONS ===\n");

// =============================================================================
// 1. Find all the topics and tasks which are taught in the month of October
// =============================================================================

print("1. Topics and Tasks taught in October 2020:");
print("-------------------------------------------");

// Topics taught in October 2020
print("\nTopics taught in October 2020:");
db.topics.find({
  taught_date: {
    $gte: ISODate("2020-10-01"),
    $lt: ISODate("2020-11-01")
  }
}, {
  topic_id: 1,
  title: 1,
  taught_date: 1,
  mentor_id: 1,
  batch: 1,
  _id: 0
}).forEach(printjson);

// Tasks assigned in October 2020
print("\nTasks assigned in October 2020:");
db.tasks.find({
  assigned_date: {
    $gte: ISODate("2020-10-01"),
    $lt: ISODate("2020-11-01")
  }
}, {
  task_id: 1,
  title: 1,
  assigned_date: 1,
  due_date: 1,
  topic_id: 1,
  batch: 1,
  _id: 0
}).forEach(printjson);

print("\n" + "=".repeat(80) + "\n");

// =============================================================================
// 2. Find all the company drives which appeared between 15 oct-2020 and 31-oct-2020
// =============================================================================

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
  package_offered: 1,
  status: 1,
  total_registrations: 1,
  total_appeared: 1,
  total_selected: 1,
  _id: 0
}).forEach(printjson);

print("\n" + "=".repeat(80) + "\n");

// =============================================================================
// 3. Find all the company drives and students who appeared for the placement
// =============================================================================

print("3. Company drives and students who appeared for placement:");
print("---------------------------------------------------------");

db.company_drives.aggregate([
  // Unwind participants array to work with individual participants
  {
    $unwind: "$participants"
  },
  // Filter only participants who appeared for the drive
  {
    $match: {
      "participants.appeared": true
    }
  },
  // Join with users collection to get student details
  {
    $lookup: {
      from: "users",
      localField: "participants.user_id",
      foreignField: "user_id",
      as: "student_info"
    }
  },
  // Project the required fields
  {
    $project: {
      drive_id: 1,
      company_name: 1,
      position: 1,
      drive_date: 1,
      package_offered: 1,
      user_id: "$participants.user_id",
      student_name: { $arrayElemAt: ["$student_info.name", 0] },
      student_email: { $arrayElemAt: ["$student_info.email", 0] },
      student_batch: { $arrayElemAt: ["$student_info.batch", 0] },
      result: "$participants.result",
      _id: 0
    }
  },
  // Sort by drive date and then by student name
  {
    $sort: {
      drive_date: 1,
      student_name: 1
    }
  }
]).forEach(printjson);

print("\n" + "=".repeat(80) + "\n");

// =============================================================================
// 4. Find the number of problems solved by each user in codekata
// =============================================================================

print("4. Number of problems solved by each user in Codekata:");
print("------------------------------------------------------");

db.codekata.aggregate([
  // Filter only solved problems
  {
    $match: {
      solved: true
    }
  },
  // Group by user_id and count solved problems
  {
    $group: {
      _id: "$user_id",
      problems_solved: { $sum: 1 },
      total_score: { $sum: "$score" },
      avg_time_minutes: { $avg: "$time_taken_minutes" }
    }
  },
  // Join with users collection to get user details
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "user_id",
      as: "user_info"
    }
  },
  // Project the final result
  {
    $project: {
      user_id: "$_id",
      student_name: { $arrayElemAt: ["$user_info.name", 0] },
      batch: { $arrayElemAt: ["$user_info.batch", 0] },
      problems_solved: 1,
      total_score: 1,
      avg_time_minutes: { $round: ["$avg_time_minutes", 1] },
      _id: 0
    }
  },
  // Sort by problems solved in descending order
  {
    $sort: { problems_solved: -1 }
  }
]).forEach(printjson);

print("\n" + "=".repeat(80) + "\n");

// =============================================================================
// 5. Find all the mentors who have mentee count more than 15
// =============================================================================

print("5. Mentors with mentee count more than 15:");
print("-----------------------------------------");

// Method 1: Using mentees_count field
print("Method 1 - Using mentees_count field:");
db.mentors.find({
  mentees_count: { $gt: 15 }
}, {
  mentor_id: 1,
  name: 1,
  email: 1,
  mentees_count: 1,
  expertise: 1,
  batch_assigned: 1,
  rating: 1,
  _id: 0
}).forEach(printjson);

// Method 2: Using array size of mentees
print("\nMethod 2 - Using mentees array size:");
db.mentors.find({
  $expr: {
    $gt: [{ $size: "$mentees" }, 15]
  }
}, {
  mentor_id: 1,
  name: 1,
  email: 1,
  mentees_count: { $size: "$mentees" },
  expertise: 1,
  batch_assigned: 1,
  rating: 1,
  _id: 0
}).forEach(printjson);

print("\n" + "=".repeat(80) + "\n");

// =============================================================================
// 6. Find the number of users who are absent and task is not submitted
//    between 15 oct-2020 and 31-oct-2020
// =============================================================================

print("6. Users absent and task not submitted (15 Oct - 31 Oct 2020):");
print("-------------------------------------------------------------");

// Complex aggregation to find users who were absent and didn't submit tasks
db.attendance.aggregate([
  // Filter attendance records for the specified date range where status is absent
  {
    $match: {
      date: {
        $gte: ISODate("2020-10-15"),
        $lte: ISODate("2020-10-31")
      },
      status: "absent"
    }
  },
  // Group by user_id to get unique absent users
  {
    $group: {
      _id: "$user_id",
      absent_dates: { $push: "$date" },
      absent_count: { $sum: 1 }
    }
  },
  // Join with tasks to find unsubmitted tasks in the same date range
  {
    $lookup: {
      from: "tasks",
      let: { user_id: "$_id" },
      pipeline: [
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
            $expr: {
              $and: [
                { $eq: ["$submissions.user_id", "$$user_id"] },
                { $eq: ["$submissions.status", "not_submitted"] }
              ]
            }
          }
        },
        {
          $project: {
            task_id: 1,
            title: 1,
            assigned_date: 1,
            due_date: 1
          }
        }
      ],
      as: "unsubmitted_tasks"
    }
  },
  // Filter only users who have unsubmitted tasks
  {
    $match: {
      "unsubmitted_tasks.0": { $exists: true }
    }
  },
  // Join with users collection to get user details
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "user_id",
      as: "user_info"
    }
  },
  // Project the final result
  {
    $project: {
      user_id: "$_id",
      student_name: { $arrayElemAt: ["$user_info.name", 0] },
      batch: { $arrayElemAt: ["$user_info.batch", 0] },
      absent_count: 1,
      unsubmitted_task_count: { $size: "$unsubmitted_tasks" },
      absent_dates: 1,
      unsubmitted_tasks: {
        $map: {
          input: "$unsubmitted_tasks",
          as: "task",
          in: {
            task_id: "$$task.task_id",
            title: "$$task.title",
            assigned_date: "$$task.assigned_date"
          }
        }
      },
      _id: 0
    }
  },
  // Sort by student name
  {
    $sort: { student_name: 1 }
  }
]).forEach(printjson);

// Summary count
print("\nSummary - Total count of users who were absent AND didn't submit tasks:");
var count = db.attendance.aggregate([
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
  },
  {
    $lookup: {
      from: "tasks",
      let: { user_id: "$_id" },
      pipeline: [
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
      "unsubmitted_tasks.0": { $exists: true }
    }
  },
  {
    $count: "total_users"
  }
]).toArray();

if (count.length > 0) {
  print("Total number of users: " + count[0].total_users);
} else {
  print("Total number of users: 0");
}

print("\n" + "=".repeat(80) + "\n");

// =============================================================================
// ADDITIONAL USEFUL QUERIES FOR INSIGHTS
// =============================================================================

print("ADDITIONAL INSIGHTS:");
print("===================");

// Batch-wise student distribution
print("\n7. Student distribution by batch:");
db.users.aggregate([
  {
    $group: {
      _id: "$batch",
      total_students: { $sum: 1 }
    }
  },
  {
    $sort: { _id: 1 }
  }
]).forEach(printjson);

// Overall attendance statistics
print("\n8. Overall attendance statistics:");
db.attendance.aggregate([
  {
    $group: {
      _id: "$status",
      count: { $sum: 1 }
    }
  },
  {
    $sort: { _id: 1 }
  }
]).forEach(printjson);

// Task submission statistics
print("\n9. Task submission statistics:");
db.tasks.aggregate([
  {
    $unwind: "$submissions"
  },
  {
    $group: {
      _id: "$submissions.status",
      count: { $sum: 1 }
    }
  },
  {
    $sort: { _id: 1 }
  }
]).forEach(printjson);

// Company drive placement statistics
print("\n10. Company drive placement results:");
db.company_drives.aggregate([
  {
    $unwind: "$participants"
  },
  {
    $group: {
      _id: "$participants.result",
      count: { $sum: 1 }
    }
  },
  {
    $sort: { _id: 1 }
  }
]).forEach(printjson);

// Top performing students in CodeKata
print("\n11. Top 3 performers in CodeKata:");
db.codekata.aggregate([
  {
    $match: { solved: true }
  },
  {
    $group: {
      _id: "$user_id",
      problems_solved: { $sum: 1 },
      total_score: { $sum: "$score" }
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
      total_score: 1,
      _id: 0
    }
  },
  {
    $sort: { problems_solved: -1, total_score: -1 }
  },
  {
    $limit: 3
  }
]).forEach(printjson);

print("\n=== END OF QUERY SOLUTIONS ===");
