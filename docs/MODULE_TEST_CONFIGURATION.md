# Module Test Configuration Guide

## Overview
This document explains how to configure tests for course modules to enable the test functionality in the course content sidebar.

## Current Implementation Status

### ✅ Frontend Ready
The frontend is fully implemented and ready to display module tests. The test button will appear in the course content sidebar when:
1. A module has `hasTest: true` flag
2. A module has a `test` object with configuration
3. A module has an `assessment` property

### 🔧 Temporary Development Mode
Currently, the test button is shown for **ALL modules** in development mode. To disable this:
1. Open `/app/courses/details/[id]/content/page.js`
2. Find line 424
3. Remove `true ||` from the condition
4. The line should change from:
   ```javascript
   {(true || courseModule.hasTest || courseModule.test || courseModule.assessment) && (
   ```
   To:
   ```javascript
   {(courseModule.hasTest || courseModule.test || courseModule.assessment) && (
   ```

## Module Structure Requirements

### Option 1: Simple Flag (Recommended)
Add a `hasTest` boolean flag to modules that have tests:

```javascript
{
  "id": "module-123",
  "title": "Introduction to Risk Management",
  "description": "Module description",
  "lessons": [...],
  "hasTest": true  // This enables the test button
}
```

### Option 2: Test Configuration Object
Include detailed test configuration in the module:

```javascript
{
  "id": "module-123",
  "title": "Introduction to Risk Management",
  "description": "Module description",
  "lessons": [...],
  "hasTest": true,
  "test": {
    "testId": "test_456",        // Reference to test in tests collection
    "type": "linked",             // "linked" or "custom"
    "title": "Module 1 Assessment",
    "description": "Test your understanding",
    "duration": 30,               // Duration in minutes
    "passingScore": 70,           // Percentage required to pass
    "attempts": 3,                // Max attempts allowed
    "questions": 10               // Number of questions
  }
}
```

### Option 3: Assessment Property
Alternative naming using `assessment`:

```javascript
{
  "id": "module-123",
  "title": "Introduction to Risk Management",
  "assessment": {
    "enabled": true,
    "testId": "test_456"
  }
}
```

## API Response Structure

When returning course content via the `GET /userCourse/user/courses/{courseId}/content` endpoint, ensure modules include test information:

```javascript
{
  "success": true,
  "data": {
    "course": {
      "_id": "course_123",
      "title": "Risk Management Fundamentals",
      "modules": [
        {
          "id": "module-1",
          "title": "Module 1: Introduction",
          "lessons": [...],
          "hasTest": true,  // Required for test button to show
          "test": {          // Optional: detailed configuration
            "testId": "test_123",
            "passingScore": 70
          }
        },
        {
          "id": "module-2",
          "title": "Module 2: Advanced Topics",
          "lessons": [...],
          "hasTest": false  // No test for this module
        }
      ]
    }
  }
}
```

## Database Schema Recommendations

### Modules Collection
Add these fields to your module schema:

```javascript
const moduleSchema = {
  _id: ObjectId,
  courseId: ObjectId,
  title: String,
  description: String,
  order: Number,
  lessons: [LessonSchema],
  
  // Test configuration
  hasTest: Boolean,           // Required: indicates if module has a test
  testId: ObjectId,           // Reference to test in tests collection
  testConfiguration: {
    passingScore: Number,     // Override course default
    attempts: Number,         // Override course default
    unlockNext: Boolean,      // Must pass to unlock next module
    weight: Number            // Weight in final grade calculation
  },
  
  createdAt: Date,
  updatedAt: Date
};
```

## Implementation Checklist

### Backend Tasks
- [ ] Add `hasTest` field to module schema
- [ ] Add `testId` field to link modules with tests
- [ ] Update course content API to include test information
- [ ] Ensure test configuration is returned with modules
- [ ] Create module-test association in database

### Frontend Tasks (Already Complete)
- [x] Test button in sidebar
- [x] Module test modal component
- [x] Test-taking functionality
- [x] Auto-save answers
- [x] Test submission
- [x] Results display
- [x] Progress tracking

## Testing the Implementation

1. **Add Test to Existing Module:**
   ```javascript
   // In your database or API
   db.modules.updateOne(
     { _id: "module-123" },
     { $set: { 
       hasTest: true,
       testId: "test-456"
     }}
   )
   ```

2. **Verify in Frontend:**
   - Navigate to course content page
   - Expand the module in sidebar
   - "Module Assessment" button should appear
   - Clicking it opens the test modal

3. **API Testing:**
   Use the provided Postman collection in `FRONTEND_COURSE_TEST_API_REFERENCE.md`

## Common Issues & Solutions

### Issue: Test button not showing
**Solution:** Ensure module has `hasTest: true` in the API response

### Issue: Test modal shows "Loading assessment..." forever
**Solution:** Check that the module test API endpoint is returning data:
```
GET /userCourse/user/courses/{courseId}/modules/{moduleId}/test
```

### Issue: "Test not found" error
**Solution:** Verify that test exists in database and is associated with the module

## Support
For implementation questions, refer to:
- `FRONTEND_COURSE_TEST_API_REFERENCE.md` - API endpoints documentation
- `COURSE_TEST_API_SPECIFICATION.md` - Complete API specification
- Frontend implementation in `/components/custom/student/course/ModuleTestModal.js`