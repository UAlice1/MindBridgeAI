# 🧪 Testing NGO & Admin System

## ✅ Setup Complete!

Your NGO Management and Admin Portal system is ready to test.

## 🚀 Quick Start

### 1. Start the Application

```bash
npm run dev:all
```

This will start:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8080

## 🔑 Test Accounts

### Default Admin Account
- **URL**: http://localhost:5173/admin/login
- **Email**: `admin@yourvoice.rw`
- **Password**: `admin123456`
- ⚠️ **Change this password in production!**

## 📝 Testing Workflow

### Part 1: NGO Registration (5 minutes)

1. **Open Registration Form**
   - Navigate to: http://localhost:5173/ngo/register

2. **Fill Out Form**
   ```
   Organization Name: Hope Foundation Rwanda
   Registration Number: NGO-2024-001
   Description: We provide mental health support and counseling services to vulnerable communities across Rwanda.
   
   Contact:
   - Email: contact@hopefoundation.rw
   - Phone: +250788123456
   - Website: https://hopefoundation.rw
   
   Location:
   - Address: KN 5 Ave, Nyarugenge
   - Province: Kigali
   - District: Nyarugenge
   
   Service Areas: (Select multiple)
   ✓ Mental Health
   ✓ Counseling
   ✓ Community Support
   
   Coverage Provinces: (Select multiple)
   ✓ Kigali
   ✓ Eastern
   
   Login Credentials:
   - Password: securepass123
   - Confirm Password: securepass123
   ```

3. **Submit Registration**
   - Click "Submit Registration"
   - You should see: "Registration Submitted!" success message
   - Status: **Pending approval**

### Part 2: Admin Review & Approval (5 minutes)

1. **Login as Admin**
   - Navigate to: http://localhost:5173/admin/login
   - Email: `admin@yourvoice.rw`
   - Password: `admin123456`

2. **View Dashboard**
   - You should see:
     - Total NGOs: 1
     - Pending Approval: 1 (orange badge)
     - Notifications: 1 unread

3. **Review Notification**
   - Click "Notifications" tab
   - See: "New NGO Registration - Hope Foundation Rwanda has registered"

4. **Review NGO Application**
   - Click "Pending NGOs" tab
   - See: Hope Foundation in the list
   - Click the "eye" icon to view details

5. **Verify NGO**
   - Review all information:
     - Organization details
     - Contact info
     - Service areas
     - Coverage provinces
   
   **Option A: Approve**
   - Click "Approve NGO" button (green)
   - Success: "NGO Approved" toast
   - Status changes to: **APPROVED**
   
   **Option B: Reject**
   - Click "Reject NGO" button (red)
   - Enter rejection reason: "Missing verification documents"
   - Click "Confirm Rejection"
   - Status changes to: **REJECTED**

### Part 3: Admin Creates NGO Manually (3 minutes)

1. **Navigate to Admin Dashboard**
   - Click "Create NGO" button (if added to UI)
   - Or use API directly:

   ```bash
   curl -X POST http://localhost:8080/api/admin/ngos/create \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
     -d '{
       "name": "Youth Mental Health Center",
       "email": "info@ymhc.rw",
       "phone": "+250788765432",
       "password": "ymhc2024",
       "registrationNumber": "NGO-2024-002",
       "description": "Specialized youth mental health services",
       "serviceAreas": ["Mental Health", "Counseling", "Education"],
       "coverageProvinces": ["Kigali", "Western"],
       "address": "KG 11 Ave, Kicukiro",
       "province": "Kigali",
       "district": "Kicukiro",
       "website": "https://ymhc.rw"
     }'
   ```

2. **Verify Auto-Approval**
   - NGO is created with status: **APPROVED**
   - NGO can login immediately

### Part 4: NGO Login (2 minutes)

**Note**: NGO portal dashboard needs to be created. For now, test login via API:

```bash
# Login as approved NGO
curl -X POST http://localhost:8080/api/ngo/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "contact@hopefoundation.rw",
    "password": "securepass123"
  }'
```

**Expected Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1...",
  "ngo": {
    "id": "...",
    "name": "Hope Foundation Rwanda",
    "email": "contact@hopefoundation.rw",
    "status": "APPROVED"
  }
}
```

## 🧪 API Testing

### Test All Endpoints

#### 1. NGO Registration
```bash
curl -X POST http://localhost:8080/api/ngo/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test NGO",
    "email": "test@ngo.rw",
    "phone": "+250788999888",
    "password": "testpass123",
    "registrationNumber": "NGO-TEST-001",
    "description": "Test NGO for system validation",
    "serviceAreas": ["Mental Health"],
    "coverageProvinces": ["Kigali"],
    "address": "Test Address",
    "province": "Kigali",
    "district": "Gasabo"
  }'
```

#### 2. Admin Login
```bash
curl -X POST http://localhost:8080/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@yourvoice.rw",
    "password": "admin123456"
  }'
```

#### 3. Get All NGOs (Admin)
```bash
curl -X GET http://localhost:8080/api/admin/ngos \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

#### 4. Get Pending NGOs
```bash
curl -X GET "http://localhost:8080/api/admin/ngos?status=PENDING" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

#### 5. Approve NGO
```bash
curl -X PUT http://localhost:8080/api/admin/ngos/NGO_ID/verify \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "status": "APPROVED"
  }'
```

#### 6. Reject NGO
```bash
curl -X PUT http://localhost:8080/api/admin/ngos/NGO_ID/verify \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "status": "REJECTED",
    "rejectionReason": "Incomplete documentation"
  }'
```

#### 7. Get Admin Notifications
```bash
curl -X GET http://localhost:8080/api/admin/notifications \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

#### 8. Get Dashboard Stats
```bash
curl -X GET http://localhost:8080/api/admin/dashboard/stats \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

## ✅ Verification Checklist

### NGO Registration
- [ ] Form loads without errors
- [ ] All fields are validated
- [ ] Service areas can be selected
- [ ] Provinces can be selected
- [ ] Password confirmation works
- [ ] Registration succeeds
- [ ] Success message displayed
- [ ] Can't register with duplicate email
- [ ] Can't register with duplicate registration number

### Admin Portal
- [ ] Admin can login
- [ ] Dashboard stats display correctly
- [ ] Pending NGOs count is accurate
- [ ] Can view all NGOs
- [ ] Can filter by status
- [ ] Search functionality works
- [ ] Can click to view NGO details

### NGO Verification
- [ ] All NGO details visible
- [ ] Service areas display as badges
- [ ] Coverage provinces display
- [ ] Approve button works
- [ ] Reject form appears
- [ ] Reject with reason works
- [ ] Status updates in database
- [ ] Notification sent on status change

### Notifications
- [ ] Admin receives notification on NGO registration
- [ ] Unread count displays correctly
- [ ] Can mark notifications as read
- [ ] Can click to view related NGO
- [ ] Notifications sorted by date

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module '@prisma/client'"
**Solution**: 
```bash
npm run db:generate
```

### Issue: "Invalid token" when testing admin endpoints
**Solution**: 
1. Login as admin first
2. Copy the token from response
3. Use it in Authorization header: `Bearer YOUR_TOKEN`

### Issue: NGO can't login after approval
**Solution**: 
1. Check NGO status is "APPROVED"
2. Check isActive is true
3. Verify password is correct

### Issue: Components not rendering
**Solution**:
1. Check console for errors
2. Verify all imports are correct
3. Make sure Chakra UI components are installed
4. Check React Router routes are correct

### Issue: Database error
**Solution**:
```bash
npm run db:push
npm run db:seed-admin
```

## 📊 Expected Results

After completing all tests:

### Database State
- **admins** table: 1 admin user
- **ngos** table: 2-3 NGO records (various statuses)
- **admin_notifications** table: 2-3 notifications
- **ngo_documents** table: Empty (until file upload implemented)
- **ngo_staff** table: Empty (until staff management added)

### Admin Dashboard
- Total NGOs: 2-3
- Pending: Varies based on approvals
- Approved: 1-2
- Notifications: 2-3

## 🎯 Next Steps

1. **Test Document Upload**
   - Implement file storage
   - Test document upload from NGO
   - Verify admin can view documents

2. **Email Notifications**
   - Configure email service (SendGrid, AWS SES)
   - Send approval/rejection emails
   - Test email delivery

3. **NGO Dashboard**
   - Create NGO login page
   - Build NGO dashboard
   - Add case management

4. **Production Deployment**
   - Change admin password
   - Set up environment variables
   - Deploy to production server

## 📞 Support

If you encounter issues:
1. Check browser console for errors
2. Check server logs
3. Verify database connection
4. Review API responses

Happy Testing! 🚀
