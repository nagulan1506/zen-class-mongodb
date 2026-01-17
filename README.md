# Zen Class Programme - MongoDB Database Design

A comprehensive MongoDB database solution for managing a coding bootcamp/training programme with collections for users, mentors, topics, tasks, attendance, codekata problems, and company placement drives.

## 📋 Table of Contents

- [Overview](#overview)
- [Database Schema](#database-schema)
- [Collections](#collections)
- [Query Requirements](#query-requirements)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [Query Solutions](#query-solutions)
- [Sample Data](#sample-data)
- [Performance Optimization](#performance-optimization)

## 🎯 Overview

This project implements a MongoDB database system for managing a coding bootcamp called "Zen Class Programme". The system tracks students, mentors, course content, assignments, attendance, coding practice, and job placement activities.

### Key Features

- Student enrollment and profile management
- Course content and topic tracking
- Assignment submission and grading
- Attendance monitoring
- CodeKata problem-solving tracking
- Company placement drive management
- Mentor-mentee relationship tracking

## 🗄️ Database Schema

The database consists of 7 main collections:

1. **users** - Student information and profiles
2. **mentors** - Mentor details and their assigned mentees
3. **topics** - Course topics and learning materials
4. **tasks** - Assignments and submissions
5. **attendance** - Daily attendance records
6. **codekata** - Programming problem solutions
7. **company_drives** - Job placement drives and results

## 📚 Collections

### Users Collection
```javascript
{
  user_id: "USR001",
  name: "John Doe",
  email: "john.doe@example.com",
  phone: "+1234567890",
  batch: "FSD-B1",
  enrollment_date: ISODate("2020-09-01"),
  status: "active",
  profile: {
    education: "BE Computer Science",
    experience: "Fresher",
    skills: ["JavaScript", "React", "Node.js"]
  }
}
```

### Mentors Collection
```javascript
{
  mentor_id: "MEN001",
  name: "Sarah Johnson",
  email: "sarah.johnson@zenclass.com",
  expertise: ["JavaScript", "React", "Node.js", "MongoDB"],
  mentees_count: 18,
  mentees: [
    { user_id: "USR001", assigned_date: ISODate("2020-09-01"), status: "active" }
  ]
}
```

### Topics Collection
```javascript
{
  topic_id: "TOP001",
  title: "JavaScript Fundamentals",
  taught_date: ISODate("2020-10-15"),
  mentor_id: "MEN001",
  batch: "FSD-B1",
  duration_hours: 4
}
```

### Tasks Collection
```javascript
{
  task_id: "TSK001",
  title: "JavaScript Functions Assignment",
  topic_id: "TOP001",
  assigned_date: ISODate("2020-10-16"),
  due_date: ISODate("2020-10-20"),
  submissions: [
    {
      user_id: "USR001",
      submitted_at: ISODate("2020-10-19"),
      status: "submitted",
      marks: 85
    }
  ]
}
```

### Attendance Collection
```javascript
{
  user_id: "USR001",
  date: ISODate("2020-10-15"),
  topic_id: "TOP001",
  status: "present",
  check_in_time: ISODate("2020-10-15T09:00:00Z"),
  batch: "FSD-B1"
}
```

### CodeKata Collection
```javascript
{
  user_id: "USR001",
  problem_id: "CK001",
  problem_title: "Two Sum",
  difficulty: "Easy",
  solved: true,
  solved_at: ISODate("2020-10-18"),
  score: 100
}
```

### Company Drives Collection
```javascript
{
  drive_id: "CD001",
  company_name: "TechCorp Solutions",
  position: "Software Developer",
  drive_date: ISODate("2020-10-25"),
  package_offered: "6 LPA",
  participants: [
    {
      user_id: "USR001",
      appeared: true,
      result: "selected"
    }
  ]
}
```

## 🎯 Query Requirements

The system addresses these specific queries:

1. **Find all topics and tasks taught in October**
2. **Find company drives between 15 Oct 2020 and 31 Oct 2020**
3. **Find company drives and students who appeared for placement**
4. **Find number of problems solved by each user in CodeKata**
5. **Find mentors with more than 15 mentees**
6. **Find users absent AND task not submitted (15-31 Oct 2020)**

## 🚀 Installation & Setup

### Prerequisites
- MongoDB 4.4 or higher
- MongoDB Compass (optional, for GUI)

### Setup Steps

1. **Install MongoDB**
   ```bash
   # On macOS using Homebrew
   brew install mongodb-community
   
   # On Ubuntu
   sudo apt-get install mongodb
   
   # On Windows - Download from MongoDB official website
   ```

2. **Start MongoDB Service**
   ```bash
   # macOS/Linux
   sudo systemctl start mongod
   
   # Or using brew services on macOS
   brew services start mongodb-community
   ```

3. **Create Database and Import Sample Data**
   ```bash
   # Connect to MongoDB
   mongosh
   
   # Create database
   use zen_class
   
   # Load sample data (run the sample_data.js file)
   load('./sample_data.js')
   ```

## 💻 Usage

### Loading Sample Data
```bash
# In MongoDB shell
mongosh zen_class --eval "load('./sample_data.js')"
```

### Running Query Solutions
```bash
# Execute all query solutions
mongosh zen_class --eval "load('./query_solutions.js')"
```

### Individual Query Execution
```javascript
// Connect to database
use zen_class

// Example: Topics taught in October
db.topics.find({
  taught_date: {
    $gte: ISODate("2020-10-01"),
    $lt: ISODate("2020-11-01")
  }
})
```

## 🔍 Query Solutions

### 1. Topics and Tasks in October
```javascript
// Topics
db.topics.find({
  taught_date: { $gte: ISODate("2020-10-01"), $lt: ISODate("2020-11-01") }
})

// Tasks  
db.tasks.find({
  assigned_date: { $gte: ISODate("2020-10-01"), $lt: ISODate("2020-11-01") }
})
```

### 2. Company Drives (15-31 Oct 2020)
```javascript
db.company_drives.find({
  drive_date: {
    $gte: ISODate("2020-10-15"),
    $lte: ISODate("2020-10-31")
  }
})
```

### 3. Students Who Appeared for Placement
```javascript
db.company_drives.aggregate([
  { $unwind: "$participants" },
  { $match: { "participants.appeared": true } },
  {
    $lookup: {
      from: "users",
      localField: "participants.user_id",
      foreignField: "user_id",
      as: "student_info"
    }
  }
])
```

### 4. CodeKata Problems Solved by Each User
```javascript
db.codekata.aggregate([
  { $match: { solved: true } },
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
  }
])
```

### 5. Mentors with More Than 15 Mentees
```javascript
db.mentors.find({
  mentees_count: { $gt: 15 }
})
```

### 6. Users Absent AND Task Not Submitted
```javascript
db.attendance.aggregate([
  {
    $match: {
      date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-31") },
      status: "absent"
    }
  },
  // ... complex aggregation pipeline
  // See query_solutions.js for complete implementation
])
```

## 📊 Sample Data

The project includes comprehensive sample data:

- **5 Students** across different batches
- **3 Mentors** with varying expertise
- **5 Topics** covering full-stack development
- **3 Assignments** with submission tracking
- **11 Attendance records** with various statuses
- **13 CodeKata problems** with solutions
- **3 Company drives** with participant results

### Key Sample Users
- **USR001**: John Doe - High performer, active in all activities
- **USR002**: Jane Smith - Irregular attendance, missed submissions
- **USR004**: Sarah Wilson - Consistent performer
- **USR005**: David Brown - Python specialist

## ⚡ Performance Optimization

### Indexes Created
```javascript
// Essential indexes for query performance
db.users.createIndex({ "user_id": 1 })
db.topics.createIndex({ "taught_date": 1 })
db.tasks.createIndex({ "assigned_date": 1 })
db.attendance.createIndex({ "user_id": 1, "date": 1 })
db.codekata.createIndex({ "user_id": 1, "solved": 1 })
db.company_drives.createIndex({ "drive_date": 1 })
db.mentors.createIndex({ "mentees_count": 1 })
```

### Query Performance Tips
1. **Date Range Queries**: Always use ISODate() for proper date comparison
2. **Aggregation Pipelines**: Order stages by selectivity (most restrictive first)
3. **Lookup Operations**: Ensure foreign key fields are indexed
4. **Array Operations**: Use appropriate operators ($unwind, $elemMatch)

## 📁 File Structure
```
zen-class-mongodb/
├── README.md                 # This file
├── database_schema.md        # Detailed schema documentation
├── sample_data.js           # Sample data insertion script
├── query_solutions.js       # All query solutions
└── queries.js              # Extended queries with sample data
```

## 🔧 Troubleshooting

### Common Issues

1. **Date Comparison Issues**
   - Always use `ISODate()` for date objects
   - Ensure proper timezone handling

2. **Aggregation Pipeline Errors**
   - Check field names and structure
   - Validate each stage independently

3. **Performance Issues**
   - Verify indexes are created
   - Use `explain()` to analyze query execution

## 📈 Future Enhancements

- Add authentication and authorization
- Implement data validation schemas
- Add audit logging for data changes
- Create backup and restore procedures
- Add monitoring and alerting

## 📞 Support

For questions or issues:
1. Check the query solutions in `query_solutions.js`
2. Verify sample data is loaded correctly
3. Ensure all indexes are created
4. Review MongoDB logs for errors

---

**Note**: This is a demonstration project for educational purposes. In production environments, additional security measures, data validation, and error handling should be implemented.