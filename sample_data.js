// Sample Data Insertion Script for Zen Class Programme MongoDB Database
// Run this script in MongoDB shell or MongoDB Compass to populate the database with sample data

// Use the zen_class database
use zen_class;

// Clear existing collections (optional)
db.users.drop();
db.topics.drop();
db.tasks.drop();
db.attendance.drop();
db.codekata.drop();
db.company_drives.drop();
db.mentors.drop();

// Insert sample users
db.users.insertMany([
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
    },
    created_at: ISODate("2020-09-01"),
    updated_at: ISODate("2020-09-01")
  },
  {
    user_id: "USR002",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+1234567891",
    batch: "FSD-B1",
    enrollment_date: ISODate("2020-09-01"),
    status: "active",
    profile: {
      education: "MCA",
      experience: "1 year",
      skills: ["JavaScript", "Angular", "Python"]
    },
    created_at: ISODate("2020-09-01"),
    updated_at: ISODate("2020-09-01")
  },
  {
    user_id: "USR003",
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    phone: "+1234567892",
    batch: "FSD-B2",
    enrollment_date: ISODate("2020-09-15"),
    status: "active",
    profile: {
      education: "BTech IT",
      experience: "Fresher",
      skills: ["Java", "Spring Boot", "MySQL"]
    },
    created_at: ISODate("2020-09-15"),
    updated_at: ISODate("2020-09-15")
  },
  {
    user_id: "USR004",
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    phone: "+1234567893",
    batch: "FSD-B1",
    enrollment_date: ISODate("2020-09-01"),
    status: "active",
    profile: {
      education: "BE Electronics",
      experience: "2 years",
      skills: ["HTML", "CSS", "JavaScript"]
    },
    created_at: ISODate("2020-09-01"),
    updated_at: ISODate("2020-09-01")
  },
  {
    user_id: "USR005",
    name: "David Brown",
    email: "david.brown@example.com",
    phone: "+1234567894",
    batch: "FSD-B1",
    enrollment_date: ISODate("2020-09-01"),
    status: "active",
    profile: {
      education: "MSc Computer Science",
      experience: "Fresher",
      skills: ["Python", "Django", "PostgreSQL"]
    },
    created_at: ISODate("2020-09-01"),
    updated_at: ISODate("2020-09-01")
  }
]);

// Insert sample mentors
db.mentors.insertMany([
  {
    mentor_id: "MEN001",
    name: "Sarah Johnson",
    email: "sarah.johnson@zenclass.com",
    phone: "+1234567800",
    expertise: ["JavaScript", "React", "Node.js", "MongoDB"],
    experience_years: 5,
    batch_assigned: ["FSD-B1", "FSD-B2"],
    mentees: [
      { user_id: "USR001", assigned_date: ISODate("2020-09-01"), status: "active" },
      { user_id: "USR002", assigned_date: ISODate("2020-09-01"), status: "active" },
      { user_id: "USR003", assigned_date: ISODate("2020-09-15"), status: "active" },
      { user_id: "USR004", assigned_date: ISODate("2020-09-01"), status: "active" },
      { user_id: "USR005", assigned_date: ISODate("2020-09-01"), status: "active" }
    ],
    mentees_count: 18,  // Assuming more students not shown in sample
    rating: 4.8,
    status: "active",
    created_at: ISODate("2020-09-01"),
    updated_at: ISODate("2020-10-01")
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
      { user_id: "USR006", assigned_date: ISODate("2020-09-01"), status: "active" },
      { user_id: "USR007", assigned_date: ISODate("2020-09-01"), status: "active" }
    ],
    mentees_count: 12,
    rating: 4.6,
    status: "active",
    created_at: ISODate("2020-09-01"),
    updated_at: ISODate("2020-10-01")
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
      { user_id: "USR008", assigned_date: ISODate("2020-09-01"), status: "active" },
      { user_id: "USR009", assigned_date: ISODate("2020-09-01"), status: "active" },
      { user_id: "USR010", assigned_date: ISODate("2020-09-01"), status: "active" }
    ],
    mentees_count: 16,
    rating: 4.9,
    status: "active",
    created_at: ISODate("2020-09-01"),
    updated_at: ISODate("2020-10-01")
  }
]);

// Insert sample topics
db.topics.insertMany([
  {
    topic_id: "TOP001",
    title: "JavaScript Fundamentals",
    description: "Basic concepts of JavaScript programming",
    category: "Programming",
    difficulty: "Beginner",
    duration_hours: 4,
    taught_date: ISODate("2020-10-15"),
    mentor_id: "MEN001",
    batch: "FSD-B1",
    materials: [
      { type: "video", url: "https://example.com/js-fundamentals" },
      { type: "document", url: "https://example.com/js-notes.pdf" }
    ],
    created_at: ISODate("2020-10-15"),
    updated_at: ISODate("2020-10-15")
  },
  {
    topic_id: "TOP002",
    title: "React Components",
    description: "Understanding React components and props",
    category: "Frontend",
    difficulty: "Intermediate",
    duration_hours: 6,
    taught_date: ISODate("2020-10-20"),
    mentor_id: "MEN001",
    batch: "FSD-B1",
    materials: [
      { type: "video", url: "https://example.com/react-components" },
      { type: "document", url: "https://example.com/react-guide.pdf" }
    ],
    created_at: ISODate("2020-10-20"),
    updated_at: ISODate("2020-10-20")
  },
  {
    topic_id: "TOP003",
    title: "Node.js Express Basics",
    description: "Introduction to server-side development with Node.js and Express",
    category: "Backend",
    difficulty: "Intermediate",
    duration_hours: 8,
    taught_date: ISODate("2020-10-25"),
    mentor_id: "MEN001",
    batch: "FSD-B1",
    materials: [
      { type: "video", url: "https://example.com/nodejs-express" },
      { type: "document", url: "https://example.com/nodejs-notes.pdf" }
    ],
    created_at: ISODate("2020-10-25"),
    updated_at: ISODate("2020-10-25")
  },
  {
    topic_id: "TOP004",
    title: "MongoDB Database Design",
    description: "NoSQL database concepts and MongoDB operations",
    category: "Database",
    difficulty: "Advanced",
    duration_hours: 6,
    taught_date: ISODate("2020-10-30"),
    mentor_id: "MEN001",
    batch: "FSD-B1",
    materials: [
      { type: "video", url: "https://example.com/mongodb-design" },
      { type: "document", url: "https://example.com/mongodb-guide.pdf" }
    ],
    created_at: ISODate("2020-10-30"),
    updated_at: ISODate("2020-10-30")
  },
  {
    topic_id: "TOP005",
    title: "HTML & CSS Basics",
    description: "Web development fundamentals",
    category: "Frontend",
    difficulty: "Beginner",
    duration_hours: 4,
    taught_date: ISODate("2020-11-05"),
    mentor_id: "MEN002",
    batch: "FSD-B2",
    materials: [
      { type: "video", url: "https://example.com/html-css" },
      { type: "document", url: "https://example.com/web-basics.pdf" }
    ],
    created_at: ISODate("2020-11-05"),
    updated_at: ISODate("2020-11-05")
  }
]);

// Insert sample tasks
db.tasks.insertMany([
  {
    task_id: "TSK001",
    title: "JavaScript Functions Assignment",
    description: "Create various JavaScript functions as per requirements",
    topic_id: "TOP001",
    assigned_date: ISODate("2020-10-16"),
    due_date: ISODate("2020-10-20"),
    batch: "FSD-B1",
    difficulty: "Medium",
    max_marks: 100,
    instructions: "Complete all function implementations with proper error handling",
    submissions: [
      {
        user_id: "USR001",
        submitted_at: ISODate("2020-10-19"),
        status: "submitted",
        marks: 85,
        feedback: "Good work, minor improvements needed"
      },
      {
        user_id: "USR002",
        submitted_at: null,
        status: "not_submitted",
        marks: 0,
        feedback: null
      },
      {
        user_id: "USR004",
        submitted_at: ISODate("2020-10-20"),
        status: "submitted",
        marks: 90,
        feedback: "Excellent implementation"
      },
      {
        user_id: "USR005",
        submitted_at: null,
        status: "not_submitted",
        marks: 0,
        feedback: null
      }
    ],
    created_at: ISODate("2020-10-16"),
    updated_at: ISODate("2020-10-20")
  },
  {
    task_id: "TSK002",
    title: "React Component Development",
    description: "Build reusable React components with proper state management",
    topic_id: "TOP002",
    assigned_date: ISODate("2020-10-21"),
    due_date: ISODate("2020-10-25"),
    batch: "FSD-B1",
    difficulty: "Hard",
    max_marks: 100,
    instructions: "Create functional and class components with hooks",
    submissions: [
      {
        user_id: "USR001",
        submitted_at: ISODate("2020-10-24"),
        status: "submitted",
        marks: 95,
        feedback: "Outstanding work with clean code"
      },
      {
        user_id: "USR002",
        submitted_at: null,
        status: "not_submitted",
        marks: 0,
        feedback: null
      },
      {
        user_id: "USR004",
        submitted_at: ISODate("2020-10-25"),
        status: "submitted",
        marks: 88,
        feedback: "Good implementation, minor styling issues"
      }
    ],
    created_at: ISODate("2020-10-21"),
    updated_at: ISODate("2020-10-25")
  },
  {
    task_id: "TSK003",
    title: "Express API Development",
    description: "Create RESTful APIs using Express.js with proper routing",
    topic_id: "TOP003",
    assigned_date: ISODate("2020-10-26"),
    due_date: ISODate("2020-10-30"),
    batch: "FSD-B1",
    difficulty: "Hard",
    max_marks: 100,
    instructions: "Implement CRUD operations with error handling and validation",
    submissions: [
      {
        user_id: "USR001",
        submitted_at: ISODate("2020-10-29"),
        status: "submitted",
        marks: 92,
        feedback: "Well-structured API with good error handling"
      },
      {
        user_id: "USR004",
        submitted_at: ISODate("2020-10-30"),
        status: "submitted",
        marks: 87,
        feedback: "Good work, add more validation"
      }
    ],
    created_at: ISODate("2020-10-26"),
    updated_at: ISODate("2020-10-30")
  }
]);

// Insert sample attendance
db.attendance.insertMany([
  // October 15, 2020 - JavaScript Fundamentals
  {
    attendance_id: "ATT001",
    user_id: "USR001",
    date: ISODate("2020-10-15"),
    topic_id: "TOP001",
    status: "present",
    check_in_time: ISODate("2020-10-15T09:00:00Z"),
    check_out_time: ISODate("2020-10-15T18:00:00Z"),
    batch: "FSD-B1",
    remarks: "Attended full session",
    created_at: ISODate("2020-10-15"),
    updated_at: ISODate("2020-10-15")
  },
  {
    attendance_id: "ATT002",
    user_id: "USR002",
    date: ISODate("2020-10-15"),
    topic_id: "TOP001",
    status: "absent",
    check_in_time: null,
    check_out_time: null,
    batch: "FSD-B1",
    remarks: "No show",
    created_at: ISODate("2020-10-15"),
    updated_at: ISODate("2020-10-15")
  },
  {
    attendance_id: "ATT003",
    user_id: "USR004",
    date: ISODate("2020-10-15"),
    topic_id: "TOP001",
    status: "present",
    check_in_time: ISODate("2020-10-15T09:15:00Z"),
    check_out_time: ISODate("2020-10-15T18:00:00Z"),
    batch: "FSD-B1",
    remarks: "Slightly late but attended full session",
    created_at: ISODate("2020-10-15"),
    updated_at: ISODate("2020-10-15")
  },
  {
    attendance_id: "ATT004",
    user_id: "USR005",
    date: ISODate("2020-10-15"),
    topic_id: "TOP001",
    status: "absent",
    check_in_time: null,
    check_out_time: null,
    batch: "FSD-B1",
    remarks: "Medical leave",
    created_at: ISODate("2020-10-15"),
    updated_at: ISODate("2020-10-15")
  },
  // October 20, 2020 - React Components
  {
    attendance_id: "ATT005",
    user_id: "USR001",
    date: ISODate("2020-10-20"),
    topic_id: "TOP002",
    status: "present",
    check_in_time: ISODate("2020-10-20T09:00:00Z"),
    check_out_time: ISODate("2020-10-20T18:00:00Z"),
    batch: "FSD-B1",
    remarks: "Active participation",
    created_at: ISODate("2020-10-20"),
    updated_at: ISODate("2020-10-20")
  },
  {
    attendance_id: "ATT006",
    user_id: "USR002",
    date: ISODate("2020-10-20"),
    topic_id: "TOP002",
    status: "absent",
    check_in_time: null,
    check_out_time: null,
    batch: "FSD-B1",
    remarks: "Personal work",
    created_at: ISODate("2020-10-20"),
    updated_at: ISODate("2020-10-20")
  },
  {
    attendance_id: "ATT007",
    user_id: "USR004",
    date: ISODate("2020-10-20"),
    topic_id: "TOP002",
    status: "present",
    check_in_time: ISODate("2020-10-20T09:00:00Z"),
    check_out_time: ISODate("2020-10-20T18:00:00Z"),
    batch: "FSD-B1",
    remarks: "Good questions asked",
    created_at: ISODate("2020-10-20"),
    updated_at: ISODate("2020-10-20")
  },
  // October 25, 2020 - Node.js Express
  {
    attendance_id: "ATT008",
    user_id: "USR001",
    date: ISODate("2020-10-25"),
    topic_id: "TOP003",
    status: "present",
    check_in_time: ISODate("2020-10-25T09:00:00Z"),
    check_out_time: ISODate("2020-10-25T18:00:00Z"),
    batch: "FSD-B1",
    remarks: "Excellent understanding",
    created_at: ISODate("2020-10-25"),
    updated_at: ISODate("2020-10-25")
  },
  {
    attendance_id: "ATT009",
    user_id: "USR002",
    date: ISODate("2020-10-25"),
    topic_id: "TOP003",
    status: "absent",
    check_in_time: null,
    check_out_time: null,
    batch: "FSD-B1",
    remarks: "Unexcused absence",
    created_at: ISODate("2020-10-25"),
    updated_at: ISODate("2020-10-25")
  },
  // October 30, 2020 - MongoDB
  {
    attendance_id: "ATT010",
    user_id: "USR001",
    date: ISODate("2020-10-30"),
    topic_id: "TOP004",
    status: "present",
    check_in_time: ISODate("2020-10-30T09:00:00Z"),
    check_out_time: ISODate("2020-10-30T18:00:00Z"),
    batch: "FSD-B1",
    remarks: "Great practical work",
    created_at: ISODate("2020-10-30"),
    updated_at: ISODate("2020-10-30")
  },
  {
    attendance_id: "ATT011",
    user_id: "USR004",
    date: ISODate("2020-10-30"),
    topic_id: "TOP004",
    status: "present",
    check_in_time: ISODate("2020-10-30T09:30:00Z"),
    check_out_time: ISODate("2020-10-30T18:00:00Z"),
    batch: "FSD-B1",
    remarks: "Late but completed all exercises",
    created_at: ISODate("2020-10-30"),
    updated_at: ISODate("2020-10-30")
  }
]);

// Insert sample codekata data
db.codekata.insertMany([
  // User 1 - John Doe
  {
    user_id: "USR001",
    problem_id: "CK001",
    problem_title: "Two Sum",
    difficulty: "Easy",
    category: "Array",
    solved: true,
    solved_at: ISODate("2020-10-18"),
    attempts: 2,
    time_taken_minutes: 30,
    solution_language: "JavaScript",
    score: 100,
    created_at: ISODate("2020-10-18"),
    updated_at: ISODate("2020-10-18")
  },
  {
    user_id: "USR001",
    problem_id: "CK002",
    problem_title: "Reverse String",
    difficulty: "Easy",
    category: "String",
    solved: true,
    solved_at: ISODate("2020-10-19"),
    attempts: 1,
    time_taken_minutes: 15,
    solution_language: "JavaScript",
    score: 100,
    created_at: ISODate("2020-10-19"),
    updated_at: ISODate("2020-10-19")
  },
  {
    user_id: "USR001",
    problem_id: "CK003",
    problem_title: "Palindrome Check",
    difficulty: "Easy",
    category: "String",
    solved: true,
    solved_at: ISODate("2020-10-20"),
    attempts: 1,
    time_taken_minutes: 20,
    solution_language: "JavaScript",
    score: 100,
    created_at: ISODate("2020-10-20"),
    updated_at: ISODate("2020-10-20")
  },
  {
    user_id: "USR001",
    problem_id: "CK004",
    problem_title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stack",
    solved: true,
    solved_at: ISODate("2020-10-22"),
    attempts: 3,
    time_taken_minutes: 45,
    solution_language: "JavaScript",
    score: 100,
    created_at: ISODate("2020-10-22"),
    updated_at: ISODate("2020-10-22")
  },
  {
    user_id: "USR001",
    problem_id: "CK005",
    problem_title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    category: "Linked List",
    solved: true,
    solved_at: ISODate("2020-10-24"),
    attempts: 2,
    time_taken_minutes: 35,
    solution_language: "JavaScript",
    score: 100,
    created_at: ISODate("2020-10-24"),
    updated_at: ISODate("2020-10-24")
  },
  // User 2 - Jane Smith
  {
    user_id: "USR002",
    problem_id: "CK001",
    problem_title: "Two Sum",
    difficulty: "Easy",
    category: "Array",
    solved: true,
    solved_at: ISODate("2020-10-23"),
    attempts: 4,
    time_taken_minutes: 60,
    solution_language: "JavaScript",
    score: 80,
    created_at: ISODate("2020-10-23"),
    updated_at: ISODate("2020-10-23")
  },
  {
    user_id: "USR002",
    problem_id: "CK002",
    problem_title: "Reverse String",
    difficulty: "Easy",
    category: "String",
    solved: false,
    solved_at: null,
    attempts: 2,
    time_taken_minutes: 0,
    solution_language: null,
    score: 0,
    created_at: ISODate("2020-10-24"),
    updated_at: ISODate("2020-10-24")
  },
  {
    user_id: "USR002",
    problem_id: "CK006",
    problem_title: "Maximum Subarray",
    difficulty: "Easy",
    category: "Array",
    solved: true,
    solved_at: ISODate("2020-10-26"),
    attempts: 3,
    time_taken_minutes: 50,
    solution_language: "JavaScript",
    score: 85,
    created_at: ISODate("2020-10-26"),
    updated_at: ISODate("2020-10-26")
  },
  // User 4 - Sarah Wilson
  {
    user_id: "USR004",
    problem_id: "CK001",
    problem_title: "Two Sum",
    difficulty: "Easy",
    category: "Array",
    solved: true,
    solved_at: ISODate("2020-10-17"),
    attempts: 1,
    time_taken_minutes: 25,
    solution_language: "JavaScript",
    score: 100,
    created_at: ISODate("2020-10-17"),
    updated_at: ISODate("2020-10-17")
  },
  {
    user_id: "USR004",
    problem_id: "CK002",
    problem_title: "Reverse String",
    difficulty: "Easy",
    category: "String",
    solved: true,
    solved_at: ISODate("2020-10-18"),
    attempts: 1,
    time_taken_minutes: 12,
    solution_language: "JavaScript",
    score: 100,
    created_at: ISODate("2020-10-18"),
    updated_at: ISODate("2020-10-18")
  },
  {
    user_id: "USR004",
    problem_id: "CK003",
    problem_title: "Palindrome Check",
    difficulty: "Easy",
    category: "String",
    solved: true,
    solved_at: ISODate("2020-10-21"),
    attempts: 2,
    time_taken_minutes: 18,
    solution_language: "JavaScript",
    score: 95,
    created_at: ISODate("2020-10-21"),
    updated_at: ISODate("2020-10-21")
  },
  // User 5 - David Brown
  {
    user_id: "USR005",
    problem_id: "CK007",
    problem_title: "Climbing Stairs",
    difficulty: "Easy",
    category: "Dynamic Programming",
    solved: true,
    solved_at: ISODate("2020-10-19"),
    attempts: 2,
    time_taken_minutes: 40,
    solution_language: "Python",
    score: 90,
    created_at: ISODate("2020-10-19"),
    updated_at: ISODate("2020-10-19")
  }
]);

// Insert sample company drives
db.company_drives.insertMany([
  {
    drive_id: "CD001",
    company_name: "TechCorp Solutions",
    position: "Software Developer",
    drive_date: ISODate("2020-10-25"),
    registration_start: ISODate("2020-10-20"),
    registration_end: ISODate("2020-10-24"),
    eligibility_criteria: {
      min_percentage: 70,
      allowed_backlogs: 0,
      skills_required: ["JavaScript", "React", "Node.js"]
    },
    package_offered: "6 LPA",
    status: "completed",
    participants: [
      {
        user_id: "USR001",
        registration_date: ISODate("2020-10-22"),
        appeared: true,
        result: "selected",
        interview_rounds: [
          { round: "technical", status: "cleared", score: 85 },
          { round: "hr", status: "cleared", score: 90 }
        ]
      },
      {
        user_id: "USR002",
        registration_date: ISODate("2020-10-23"),
        appeared: true,
        result: "rejected",
        interview_rounds: [
          { round: "technical", status: "failed", score: 45 }
        ]
      },
      {
        user_id: "USR004",
        registration_date: ISODate("2020-10-21"),
        appeared: true,
        result: "selected",
        interview_rounds: [
          { round: "technical", status: "cleared", score: 80 },
          { round: "hr", status: "cleared", score: 85 }
        ]
      }
    ],
    total_registrations: 15,
    total_appeared: 12,
    total_selected: 3,
    created_at: ISODate("2020-10-20"),
    updated_at: ISODate("2020-10-26")
  },
  {
    drive_id: "CD002",
    company_name: "Innovation Labs",
    position: "Frontend Developer",
    drive_date: ISODate("2020-10-28"),
    registration_start: ISODate("2020-10-23"),
    registration_end: ISODate("2020-10-27"),
    eligibility_criteria: {
      min_percentage: 65,
      allowed_backlogs: 1,
      skills_required: ["HTML", "CSS", "JavaScript", "React"]
    },
    package_offered: "5.5 LPA",
    status: "completed",
    participants: [
      {
        user_id: "USR001",
        registration_date: ISODate("2020-10-25"),
        appeared: true,
        result: "pending",
        interview_rounds: [
          { round: "technical", status: "cleared", score: 88 },
          { round: "hr", status: "pending", score: null }
        ]
      },
      {
        user_id: "USR004",
        registration_date: ISODate("2020-10-24"),
        appeared: true,
        result: "selected",
        interview_rounds: [
          { round: "technical", status: "cleared", score: 92 },
          { round: "hr", status: "cleared", score: 88 }
        ]
      },
      {
        user_id: "USR005",
        registration_date: ISODate("2020-10-26"),
        appeared: false,
        result: "not_appeared",
        interview_rounds: []
      }
    ],
    total_registrations: 8,
    total_appeared: 6,
    total_selected: 2,
    created_at: ISODate("2020-10-23"),
    updated_at: ISODate("2020-10-29")
  },
  {
    drive_id: "CD003",
    company_name: "DataTech Analytics",
    position: "Full Stack Developer",
    drive_date: ISODate("2020-11-15"),
    registration_start: ISODate("2020-11-10"),
    registration_end: ISODate("2020-11-14"),
    eligibility_criteria: {
      min_percentage: 75,
      allowed_backlogs: 0,
      skills_required: ["JavaScript", "React", "Node.js", "MongoDB"]
    },
    package_offered: "7 LPA",
    status: "upcoming",
    participants: [
      {
        user_id: "USR001",
        registration_date: ISODate("2020-11-12"),
        appeared: false,
        result: "registered",
        interview_rounds: []
      },
      {
        user_id: "USR003",
        registration_date: ISODate("2020-11-11"),
        appeared: false,
        result: "registered",
        interview_rounds: []
      }
    ],
    total_registrations: 10,
    total_appeared: 0,
    total_selected: 0,
    created_at: ISODate("2020-11-10"),
    updated_at: ISODate("2020-11-12")
  }
]);

// Create indexes for better performance
print("Creating indexes...");

// Users Collection indexes
db.users.createIndex({ "user_id": 1 });
db.users.createIndex({ "email": 1 });
db.users.createIndex({ "batch": 1 });

// Topics Collection indexes
db.topics.createIndex({ "topic_id": 1 });
db.topics.createIndex({ "taught_date": 1 });
db.topics.createIndex({ "mentor_id": 1 });

// Tasks Collection indexes
db.tasks.createIndex({ "task_id": 1 });
db.tasks.createIndex({ "assigned_date": 1 });
db.tasks.createIndex({ "due_date": 1 });
db.tasks.createIndex({ "topic_id": 1 });

// Attendance Collection indexes
db.attendance.createIndex({ "user_id": 1, "date": 1 });
db.attendance.createIndex({ "date": 1 });
db.attendance.createIndex({ "status": 1 });

// Codekata Collection indexes
db.codekata.createIndex({ "user_id": 1 });
db.codekata.createIndex({ "solved": 1 });
db.codekata.createIndex({ "solved_at": 1 });

// Company Drives Collection indexes
db.company_drives.createIndex({ "drive_id": 1 });
db.company_drives.createIndex({ "drive_date": 1 });
db.company_drives.createIndex({ "participants.user_id": 1 });

// Mentors Collection indexes
db.mentors.createIndex({ "mentor_id": 1 });
db.mentors.createIndex({ "mentees_count": 1 });

print("Sample data insertion completed successfully!");
print("Collections created:");
print("- users: " + db.users.countDocuments({}) + " documents");
print("- topics: " + db.topics.countDocuments({}) + " documents");
print("- tasks: " + db.tasks.countDocuments({}) + " documents");
print("- attendance: " + db.attendance.countDocuments({}) + " documents");
print("- codekata: " + db.codekata.countDocuments({}) + " documents");
print("- company_drives: " + db.company_drives.countDocuments({}) + " documents");
print("- mentors: " + db.mentors.countDocuments({}) + " documents");
