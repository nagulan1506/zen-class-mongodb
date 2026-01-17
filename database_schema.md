# Zen Class Programme - MongoDB Database Schema Design

## Collections Overview

This document outlines the database schema for the Zen class programme management system.

## 1. Users Collection

```json
{
  "_id": ObjectId(),
  "user_id": "USR001",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+1234567890",
  "batch": "FSD-B1",
  "enrollment_date": ISODate("2020-09-01"),
  "status": "active",
  "profile": {
    "education": "BE Computer Science",
    "experience": "Fresher",
    "skills": ["JavaScript", "React", "Node.js"]
  },
  "created_at": ISODate("2020-09-01"),
  "updated_at": ISODate("2020-09-01")
}
```

## 2. Topics Collection

```json
{
  "_id": ObjectId(),
  "topic_id": "TOP001",
  "title": "Introduction to JavaScript",
  "description": "Basic concepts of JavaScript programming",
  "category": "Programming",
  "difficulty": "Beginner",
  "duration_hours": 4,
  "taught_date": ISODate("2020-10-15"),
  "mentor_id": "MEN001",
  "batch": "FSD-B1",
  "materials": [
    {
      "type": "video",
      "url": "https://example.com/video1"
    },
    {
      "type": "document",
      "url": "https://example.com/doc1"
    }
  ],
  "created_at": ISODate("2020-10-15"),
  "updated_at": ISODate("2020-10-15")
}
```

## 3. Tasks Collection

```json
{
  "_id": ObjectId(),
  "task_id": "TSK001",
  "title": "JavaScript Functions Assignment",
  "description": "Create various JavaScript functions as per requirements",
  "topic_id": "TOP001",
  "assigned_date": ISODate("2020-10-16"),
  "due_date": ISODate("2020-10-20"),
  "batch": "FSD-B1",
  "difficulty": "Medium",
  "max_marks": 100,
  "instructions": "Complete all function implementations",
  "submissions": [
    {
      "user_id": "USR001",
      "submitted_at": ISODate("2020-10-19"),
      "status": "submitted",
      "marks": 85,
      "feedback": "Good work, minor improvements needed"
    }
  ],
  "created_at": ISODate("2020-10-16"),
  "updated_at": ISODate("2020-10-19")
}
```

## 4. Attendance Collection

```json
{
  "_id": ObjectId(),
  "attendance_id": "ATT001",
  "user_id": "USR001",
  "date": ISODate("2020-10-15"),
  "topic_id": "TOP001",
  "status": "present",
  "check_in_time": ISODate("2020-10-15T09:00:00Z"),
  "check_out_time": ISODate("2020-10-15T18:00:00Z"),
  "batch": "FSD-B1",
  "remarks": "Attended full session",
  "created_at": ISODate("2020-10-15"),
  "updated_at": ISODate("2020-10-15")
}
```

## 5. Codekata Collection

```json
{
  "_id": ObjectId(),
  "user_id": "USR001",
  "problem_id": "CK001",
  "problem_title": "Two Sum",
  "difficulty": "Easy",
  "category": "Array",
  "solved": true,
  "solved_at": ISODate("2020-10-18"),
  "attempts": 3,
  "time_taken_minutes": 45,
  "solution_language": "JavaScript",
  "score": 100,
  "created_at": ISODate("2020-10-18"),
  "updated_at": ISODate("2020-10-18")
}
```

## 6. Company Drives Collection

```json
{
  "_id": ObjectId(),
  "drive_id": "CD001",
  "company_name": "Tech Corp",
  "position": "Software Developer",
  "drive_date": ISODate("2020-10-25"),
  "registration_start": ISODate("2020-10-20"),
  "registration_end": ISODate("2020-10-24"),
  "eligibility_criteria": {
    "min_percentage": 70,
    "allowed_backlogs": 0,
    "skills_required": ["JavaScript", "React"]
  },
  "package_offered": "6 LPA",
  "status": "completed",
  "participants": [
    {
      "user_id": "USR001",
      "registration_date": ISODate("2020-10-22"),
      "appeared": true,
      "result": "selected",
      "interview_rounds": [
        {
          "round": "technical",
          "status": "cleared",
          "score": 85
        },
        {
          "round": "hr",
          "status": "cleared",
          "score": 90
        }
      ]
    }
  ],
  "total_registrations": 50,
  "total_appeared": 45,
  "total_selected": 8,
  "created_at": ISODate("2020-10-20"),
  "updated_at": ISODate("2020-10-26")
}
```

## 7. Mentors Collection

```json
{
  "_id": ObjectId(),
  "mentor_id": "MEN001",
  "name": "Sarah Johnson",
  "email": "sarah.johnson@zenclass.com",
  "phone": "+1234567891",
  "expertise": ["JavaScript", "React", "Node.js", "MongoDB"],
  "experience_years": 5,
  "batch_assigned": ["FSD-B1", "FSD-B2"],
  "mentees": [
    {
      "user_id": "USR001",
      "assigned_date": ISODate("2020-09-01"),
      "status": "active"
    },
    {
      "user_id": "USR002",
      "assigned_date": ISODate("2020-09-01"),
      "status": "active"
    }
  ],
  "mentees_count": 18,
  "rating": 4.8,
  "status": "active",
  "created_at": ISODate("2020-09-01"),
  "updated_at": ISODate("2020-10-01")
}
```

## Indexes

### Recommended Indexes for Performance

```javascript
// Users Collection
db.users.createIndex({ "user_id": 1 })
db.users.createIndex({ "email": 1 })
db.users.createIndex({ "batch": 1 })

// Topics Collection
db.topics.createIndex({ "topic_id": 1 })
db.topics.createIndex({ "taught_date": 1 })
db.topics.createIndex({ "mentor_id": 1 })

// Tasks Collection
db.tasks.createIndex({ "task_id": 1 })
db.tasks.createIndex({ "assigned_date": 1 })
db.tasks.createIndex({ "due_date": 1 })
db.tasks.createIndex({ "topic_id": 1 })

// Attendance Collection
db.attendance.createIndex({ "user_id": 1, "date": 1 })
db.attendance.createIndex({ "date": 1 })
db.attendance.createIndex({ "status": 1 })

// Codekata Collection
db.codekata.createIndex({ "user_id": 1 })
db.codekata.createIndex({ "solved": 1 })
db.codekata.createIndex({ "solved_at": 1 })

// Company Drives Collection
db.company_drives.createIndex({ "drive_id": 1 })
db.company_drives.createIndex({ "drive_date": 1 })
db.company_drives.createIndex({ "participants.user_id": 1 })

// Mentors Collection
db.mentors.createIndex({ "mentor_id": 1 })
db.mentors.createIndex({ "mentees_count": 1 })
```

## Data Relationships

1. **Users** → **Attendance**: One-to-Many (user_id)
2. **Users** → **Codekata**: One-to-Many (user_id)
3. **Users** → **Company Drives**: Many-to-Many (participants array)
4. **Topics** → **Tasks**: One-to-Many (topic_id)
5. **Topics** → **Attendance**: One-to-Many (topic_id)
6. **Mentors** → **Users**: One-to-Many (mentees array)
7. **Mentors** → **Topics**: One-to-Many (mentor_id)