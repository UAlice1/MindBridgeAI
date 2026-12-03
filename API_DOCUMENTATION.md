# YourVoice API Documentation

Base URL: `http://localhost:3001/api`

## Table of Contents
1. [Authentication](#authentication)
2. [Users](#users)
3. [Conversations](#conversations)
4. [Reports](#reports)
5. [Professionals](#professionals)
6. [Analytics](#analytics)

---

## Authentication

### Register Professional
```http
POST /api/professionals/register
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123",
  "name": "John Doe",
  "role": "COUNSELOR",
  "organization": "Mental Health Rwanda",
  "phone": "+250788123456"
}
```

**Response:**
```json
{
  "professional": {
    "id": "...",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "COUNSELOR",
    "organization": "Mental Health Rwanda",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login
```http
POST /api/professionals/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

---

## Users

### Create Anonymous User
```http
POST /api/users
```

**Request Body:**
```json
{
  "anonymousHash": "YV-A1B2C3D4"
}
```

### Get or Create User
```http
POST /api/users/get-or-create
```

**Request Body:**
```json
{
  "anonymousHash": "YV-A1B2C3D4"
}
```

### Get User by Hash
```http
GET /api/users/:hash
```

**Response:**
```json
{
  "id": "...",
  "anonymousHash": "YV-A1B2C3D4",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "lastActive": "2024-01-01T00:00:00.000Z",
  "conversations": [...],
  "reports": [...]
}
```

---

## Conversations

### Create Conversation
```http
POST /api/conversations
```

**Request Body:**
```json
{
  "userId": "user_id_here",
  "mode": "TEXT",
  "language": "EN"
}
```

### Get Conversation
```http
GET /api/conversations/:id
```

### Get User's Conversations
```http
GET /api/conversations/user/:userId?limit=10&offset=0
```

### Add Message
```http
POST /api/conversations/:id/messages
```

**Request Body:**
```json
{
  "role": "USER",
  "content": "I'm feeling anxious today",
  "emotion": "anxious",
  "language": "EN"
}
```

### End Conversation
```http
PATCH /api/conversations/:id/end
```

**Request Body:**
```json
{
  "summary": "User discussed anxiety symptoms and received coping strategies"
}
```

### Get Conversation Messages
```http
GET /api/conversations/:id/messages
```

### Delete Conversation
```http
DELETE /api/conversations/:id
```

---

## Reports

### Create Report
```http
POST /api/reports
```

**Request Body:**
```json
{
  "userId": "user_id_here",
  "caseType": "MENTAL_HEALTH",
  "riskLevel": "MEDIUM",
  "description": "Experiencing severe depression and need help",
  "isAnonymous": true,
  "contactName": "Jane Doe",
  "contactPhone": "+250788123456",
  "contactEmail": "jane@example.com",
  "province": "Kigali",
  "district": "Gasabo"
}
```

**Response:**
```json
{
  "id": "...",
  "reportId": "RPT-A1B2C3D4",
  "caseType": "MENTAL_HEALTH",
  "riskLevel": "MEDIUM",
  "description": "...",
  "status": "PENDING",
  "submittedAt": "2024-01-01T00:00:00.000Z"
}
```

### Get Report by ID
```http
GET /api/reports/:id
```

### Get Report by Report Code
```http
GET /api/reports/code/:reportId
```

Example: `GET /api/reports/code/RPT-A1B2C3D4`

### Get All Reports (with filters)
```http
GET /api/reports?status=PENDING&riskLevel=HIGH&limit=20&offset=0
```

**Query Parameters:**
- `status`: PENDING | IN_PROGRESS | RESOLVED | CLOSED
- `riskLevel`: LOW | MEDIUM | HIGH | URGENT
- `caseType`: ABUSE | CRISIS | MENTAL_HEALTH | GBV | OTHER
- `limit`: Number of results (default: 20)
- `offset`: Pagination offset (default: 0)

### Update Report
```http
PATCH /api/reports/:id
```

**Request Body:**
```json
{
  "status": "IN_PROGRESS",
  "assignedTo": "professional_id_here",
  "professionalNotes": "Initial assessment completed",
  "responseMessage": "We have received your case and are reviewing it"
}
```

### Create Referral
```http
POST /api/reports/:id/referrals
```

**Request Body:**
```json
{
  "ngoId": "ngo-123",
  "ngoName": "Mental Health Rwanda",
  "notes": "Patient needs immediate counseling support"
}
```

### Update Referral Status
```http
PATCH /api/reports/referrals/:referralId
```

**Request Body:**
```json
{
  "status": "CONTACTED",
  "notes": "NGO contacted, appointment scheduled"
}
```

### Get Report Statistics
```http
GET /api/reports/stats/overview
```

**Response:**
```json
{
  "totalReports": 150,
  "byStatus": [
    { "status": "PENDING", "_count": 45 },
    { "status": "IN_PROGRESS", "_count": 60 },
    { "status": "RESOLVED", "_count": 45 }
  ],
  "byRiskLevel": [...],
  "byCaseType": [...]
}
```

### Delete Report
```http
DELETE /api/reports/:id
```

---

## Professionals

### Get All Professionals
```http
GET /api/professionals?role=COUNSELOR&isActive=true
```

### Get Professional by ID
```http
GET /api/professionals/:id
```

### Update Professional
```http
PATCH /api/professionals/:id
```

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "+250788999999",
  "organization": "New Organization",
  "isActive": true
}
```

### Change Password
```http
POST /api/professionals/:id/change-password
```

**Request Body:**
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword456"
}
```

### Delete Professional
```http
DELETE /api/professionals/:id
```

---

## Analytics

### Create Session Log
```http
POST /api/analytics/sessions
```

**Request Body:**
```json
{
  "userId": "user_id_here",
  "sessionType": "CHAT",
  "mode": "TEXT",
  "language": "EN",
  "crisisDetected": false,
  "emotionTags": ["anxious", "worried"]
}
```

### End Session Log
```http
PATCH /api/analytics/sessions/:id/end
```

**Request Body:**
```json
{
  "duration": 1800,
  "endedAt": "2024-01-01T00:30:00.000Z"
}
```

### Get Session Logs
```http
GET /api/analytics/sessions?userId=...&sessionType=CHAT&crisisDetected=true&limit=50&offset=0
```

### Get Dashboard Statistics
```http
GET /api/analytics/dashboard/stats?startDate=2024-01-01&endDate=2024-01-31
```

**Response:**
```json
{
  "overview": {
    "totalUsers": 500,
    "totalConversations": 1250,
    "totalReports": 150,
    "totalSessions": 1500,
    "crisisSessions": 75,
    "crisisRate": "5.00"
  },
  "reports": {
    "byRiskLevel": [...],
    "byStatus": [...]
  },
  "sessions": {
    "byType": [...]
  },
  "recentActivity": [...]
}
```

### Get Emotion Trends
```http
GET /api/analytics/emotions/trends?startDate=2024-01-01&endDate=2024-01-31&limit=10
```

**Response:**
```json
[
  { "emotion": "anxious", "count": 125 },
  { "emotion": "sad", "count": 98 },
  { "emotion": "worried", "count": 87 }
]
```

### Get Language Usage
```http
GET /api/analytics/languages/usage
```

**Response:**
```json
[
  { "language": "EN", "_count": 850 },
  { "language": "RW", "_count": 650 }
]
```

### Get Crisis Timeline
```http
GET /api/analytics/crisis/timeline?days=7
```

**Response:**
```json
[
  {
    "date": "2024-01-01",
    "total": 50,
    "crisis": 3,
    "crisisRate": "6.00"
  },
  ...
]
```

---

## Enums Reference

### ConversationMode
- `TEXT`
- `VOICE`

### Language
- `EN` (English)
- `RW` (Kinyarwanda)

### MessageRole
- `USER`
- `AI`

### CaseType
- `ABUSE`
- `CRISIS`
- `MENTAL_HEALTH`
- `GBV`
- `OTHER`

### RiskLevel
- `LOW`
- `MEDIUM`
- `HIGH`
- `URGENT`

### ReportStatus
- `PENDING`
- `IN_PROGRESS`
- `RESOLVED`
- `CLOSED`

### ReferralStatus
- `PENDING`
- `CONTACTED`
- `ACCEPTED`
- `COMPLETED`
- `DECLINED`

### ProfessionalRole
- `COUNSELOR`
- `SOCIAL_WORKER`
- `PSYCHOLOGIST`
- `ADMIN`
- `NGO_STAFF`

### SessionType
- `CHAT`
- `VOICE`
- `REPORT_SUBMISSION`
- `DASHBOARD_ACCESS`

---

## Error Responses

All endpoints may return these error formats:

**Validation Error (400):**
```json
{
  "error": "Validation error",
  "details": [
    {
      "field": "email",
      "message": "Invalid email"
    }
  ]
}
```

**Not Found (404):**
```json
{
  "error": "Record not found"
}
```

**Conflict (409):**
```json
{
  "error": "Resource already exists",
  "field": "email"
}
```

**Server Error (500):**
```json
{
  "error": "Internal server error",
  "message": "Detailed error message (dev only)"
}
```
