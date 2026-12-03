# Testing Guide - YourVoice Backend API

## Prerequisites

1. **PostgreSQL Database (Neon)**
   - Sign up at https://neon.tech
   - Create a new project
   - Copy your connection string

2. **Environment Setup**
   - Copy `.env.example` to `.env`
   - Update `DATABASE_URL` with your Neon connection string
   - Add your `VITE_GROQ_API_KEY`
   - Update `JWT_SECRET` to a secure random string

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (creates tables)
npm run db:push

# Optional: Open Prisma Studio to view database
npm run db:studio
```

### 3. Start Development Servers

**Option A: Run Backend Only**
```bash
npm run dev:backend
```
Backend will run on: http://localhost:3001

**Option B: Run Both Frontend & Backend**
```bash
npm run dev:all
```
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

**Option C: Run Separately**

Terminal 1 (Backend):
```bash
npm run dev:backend
```

Terminal 2 (Frontend):
```bash
npm run dev
```

## Testing the API

### 1. Health Check
```bash
curl http://localhost:3001/health
```

Expected Response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "YourVoice API"
}
```

### 2. Create Anonymous User
```bash
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d "{\"anonymousHash\": \"YV-TEST123\"}"
```

### 3. Create Conversation
```bash
curl -X POST http://localhost:3001/api/conversations \
  -H "Content-Type: application/json" \
  -d "{\"userId\": \"USER_ID_FROM_STEP_2\", \"mode\": \"TEXT\", \"language\": \"EN\"}"
```

### 4. Add Message to Conversation
```bash
curl -X POST http://localhost:3001/api/conversations/CONVERSATION_ID/messages \
  -H "Content-Type: application/json" \
  -d "{\"role\": \"USER\", \"content\": \"I need help with anxiety\", \"emotion\": \"anxious\"}"
```

### 5. Create Report
```bash
curl -X POST http://localhost:3001/api/reports \
  -H "Content-Type: application/json" \
  -d "{
    \"caseType\": \"MENTAL_HEALTH\",
    \"riskLevel\": \"MEDIUM\",
    \"description\": \"Experiencing depression and need support\",
    \"isAnonymous\": true,
    \"province\": \"Kigali\",
    \"district\": \"Gasabo\"
  }"
```

### 6. Register Professional
```bash
curl -X POST http://localhost:3001/api/professionals/register \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"counselor@example.com\",
    \"password\": \"SecurePass123!\",
    \"name\": \"Dr. Jane Smith\",
    \"role\": \"COUNSELOR\",
    \"organization\": \"Mental Health Rwanda\",
    \"phone\": \"+250788123456\"
  }"
```

### 7. Login Professional
```bash
curl -X POST http://localhost:3001/api/professionals/login \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"counselor@example.com\",
    \"password\": \"SecurePass123!\"
  }"
```

### 8. Get Dashboard Stats
```bash
curl http://localhost:3001/api/analytics/dashboard/stats
```

### 9. Get All Reports
```bash
curl "http://localhost:3001/api/reports?status=PENDING&limit=10"
```

### 10. Create Session Log
```bash
curl -X POST http://localhost:3001/api/analytics/sessions \
  -H "Content-Type: application/json" \
  -d "{
    \"sessionType\": \"CHAT\",
    \"mode\": \"TEXT\",
    \"language\": \"EN\",
    \"crisisDetected\": false,
    \"emotionTags\": [\"anxious\", \"worried\"]
  }"
```

## Testing with Postman/Thunder Client

### Import Collection
You can test all endpoints using Postman or Thunder Client (VS Code extension).

**Base URL:** `http://localhost:3001/api`

### Test Sequence:

1. **Create User**
   - POST `/users/get-or-create`
   - Save `userId` from response

2. **Start Conversation**
   - POST `/conversations`
   - Use `userId` from step 1
   - Save `conversationId` from response

3. **Send Messages**
   - POST `/conversations/{conversationId}/messages`
   - Add multiple messages (USER and AI roles)

4. **Submit Report**
   - POST `/reports`
   - Save `reportId` for tracking

5. **Register Professional**
   - POST `/professionals/register`
   - Save `token` from response

6. **Login Professional**
   - POST `/professionals/login`
   - Use saved credentials

7. **Get Dashboard Data**
   - GET `/analytics/dashboard/stats`
   - GET `/reports?status=PENDING`

8. **Update Report**
   - PATCH `/reports/{reportId}`
   - Assign to professional and update status

## Common Issues & Solutions

### Issue: "Cannot connect to database"
**Solution:**
- Check your DATABASE_URL in `.env`
- Ensure Neon database is active
- Run `npm run db:push` to sync schema

### Issue: "Port 3001 already in use"
**Solution:**
- Kill the process: `npx kill-port 3001`
- Or change PORT in `.env`

### Issue: "Prisma Client not generated"
**Solution:**
```bash
npm run db:generate
```

### Issue: "Module not found"
**Solution:**
```bash
npm install
npm run db:generate
```

### Issue: CORS errors from frontend
**Solution:**
- Ensure backend is running
- Check FRONTEND_URL in `.env` matches your frontend URL

## Database Management

### View Data in Prisma Studio
```bash
npm run db:studio
```
Opens browser at http://localhost:5555

### Reset Database (Warning: Deletes all data!)
```bash
npx prisma db push --force-reset
```

### View Database Schema
```bash
npx prisma format
```

## Production Deployment

### Build Backend
```bash
npm run build:backend
```

### Start Production Server
```bash
npm run start:backend
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use secure `JWT_SECRET`
- Use production DATABASE_URL
- Configure proper CORS origins
- Enable SSL/TLS

## API Testing Checklist

- [ ] Health check responds
- [ ] Can create anonymous users
- [ ] Can create conversations
- [ ] Can add messages to conversations
- [ ] Can end conversations
- [ ] Can create reports with all fields
- [ ] Can retrieve reports by ID and code
- [ ] Can filter reports by status/risk
- [ ] Can register professionals
- [ ] Can login professionals
- [ ] Can create referrals
- [ ] Can update referral status
- [ ] Can create session logs
- [ ] Can get dashboard statistics
- [ ] Can get emotion trends
- [ ] Can get crisis timeline
- [ ] Error handling works (try invalid data)
- [ ] Validation works (try missing fields)

## Performance Testing

### Load Test with Apache Bench
```bash
# Test health endpoint (100 requests, 10 concurrent)
ab -n 100 -c 10 http://localhost:3001/health

# Test API endpoint with POST
ab -n 50 -c 5 -p test-data.json -T application/json http://localhost:3001/api/users
```

## Monitoring

### View Server Logs
Logs are output to console when running `npm run dev:backend`

Watch for:
- Database query logs (in development)
- Error messages
- API request/response times

## Next Steps

1. ✅ Install dependencies
2. ✅ Setup database
3. ✅ Start backend server
4. ✅ Test health endpoint
5. ✅ Test user endpoints
6. ✅ Test conversation endpoints
7. ✅ Test report endpoints
8. ✅ Test professional endpoints
9. ✅ Test analytics endpoints
10. ✅ Integrate with frontend

## Need Help?

Check:
- API_DOCUMENTATION.md for detailed endpoint docs
- Server console for error messages
- Prisma Studio for database inspection
- Network tab in browser DevTools for API calls
