# Course Test-Taking API Specification

## Overview
This document provides a comprehensive API specification for implementing test-taking functionality within courses. The system leverages existing test infrastructure from test-series while adding course-specific context and progress tracking.

## Architecture Approach

### Shared Test Infrastructure
The system uses a **unified test engine** that serves both:
- **Test Series**: Standalone test packages
- **Module Tests**: Tests embedded within course modules

### Key Design Principles
1. **Test Context**: Tests are context-aware (course module vs standalone)
2. **Reusable Components**: Common test engine, question bank, and evaluation system
3. **Flexible Association**: Tests can be linked to modules, courses, or test series
4. **Unified Analytics**: Single analytics engine for all test types

## Base URL Structure
```
Production: https://api.riskinn.com/api/v1
Staging: https://staging-api.riskinn.com/api/v1
```

## Authentication
All endpoints require JWT Bearer token authentication:
```
Authorization: Bearer <jwt_token>
```

---

## SHARED TEST INFRASTRUCTURE

### Test Context Types
Tests in the system have a `contextType` field that determines their usage:

```json
{
  "contextType": "module_test" | "test_series" | "practice_test",
  "contextId": "module_123" | "series_456",
  "courseId": "course_789" // Only for module tests
}
```

### Unified Test Model
```json
{
  "_id": "test_123",
  "title": "Risk Management Fundamentals",
  "testType": "assessment" | "practice" | "final",
  "contextType": "module_test",
  "contextId": "module_456",
  "courseId": "course_789",
  "questions": [...],
  "configuration": {...}
}
```

---

## 1. TEST RETRIEVAL APIs (SHARED)

### 1.1 Get Test by Context (Unified Endpoint)
**Endpoint:** `GET /tests/context`

**Description:** Retrieves test based on context (module, test-series, or practice)

**Query Parameters:**
- `contextType` (string, required): "module_test" | "test_series" | "practice_test"
- `contextId` (string, required): Module ID or Test Series ID
- `courseId` (string, optional): Required for module tests

**Alternative Module-Specific Endpoint:**
`GET /userCourse/courses/{courseId}/modules/{moduleId}/test`

**Description:** Retrieves test configuration and questions for a specific module (wrapper around unified endpoint)

**Path Parameters:**
- `courseId` (string, required): Course ID
- `moduleId` (string, required): Module ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "test": {
      "_id": "test_123",
      "title": "Module 1 Assessment",
      "description": "Test your understanding of Module 1 concepts",
      "moduleId": "module_123",
      "courseId": "course_123",
      "configuration": {
        "duration": 30,
        "totalMarks": 100,
        "passingPercentage": 70,
        "attemptsAllowed": 3,
        "shuffleQuestions": true,
        "shuffleOptions": true,
        "showResultsImmediately": true,
        "showCorrectAnswers": false,
        "negativeMarking": true,
        "negativeMarkingValue": 0.25
      },
      "instructions": [
        "Read all questions carefully",
        "You have 30 minutes to complete this test"
      ],
      "sections": [
        {
          "sectionId": "section_1",
          "title": "Multiple Choice Questions",
          "instructions": "Choose the best answer",
          "questions": [
            {
              "_id": "q_1",
              "questionText": "What is Risk Management?",
              "questionHtml": "{\"root\":{\"children\":[]}}",
              "questionType": "single_select",
              "marks": 4,
              "negativeMarks": 1,
              "difficulty": "medium",
              "tags": ["risk-management", "basics"],
              "options": [
                {
                  "_id": "opt_1",
                  "text": "Process of identifying risks",
                  "textHtml": null,
                  "imageUrl": null
                },
                {
                  "_id": "opt_2",
                  "text": "Process of avoiding all risks",
                  "textHtml": null,
                  "imageUrl": null
                }
              ],
              "attachments": [],
              "hint": "Think about the comprehensive approach"
            }
          ]
        }
      ],
      "totalQuestions": 25,
      "metadata": {
        "version": "1.0",
        "lastUpdated": "2024-01-15T10:00:00Z"
      }
    },
    "userProgress": {
      "attemptsTaken": 1,
      "lastAttemptDate": "2024-01-10T10:00:00Z",
      "bestScore": 85,
      "passed": true
    }
  }
}
```

### 1.2 Get Test Attempt History
**Endpoint:** `GET /userCourse/courses/{courseId}/modules/{moduleId}/test/attempts`

**Description:** Retrieves user's previous test attempts for a module

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "attempts": [
      {
        "_id": "attempt_123",
        "attemptNumber": 1,
        "startedAt": "2024-01-10T10:00:00Z",
        "submittedAt": "2024-01-10T10:25:00Z",
        "score": 85,
        "totalMarks": 100,
        "percentage": 85,
        "passed": true,
        "timeTaken": 1500
      }
    ],
    "remainingAttempts": 2
  }
}
```

---

## 2. TEST SESSION MANAGEMENT APIs (UNIFIED)

### 2.1 Start Test (Shared Endpoint)
**Endpoint:** `POST /tests/{testId}/start`

**Description:** Initiates a new test attempt for any test type

**Request Body:**
```json
{
  "contextType": "module_test",
  "contextId": "module_456",
  "courseId": "course_789", // Required for module tests
  "deviceInfo": {
    "browser": "Chrome 120",
    "os": "Windows 11"
  }
}
```

**Alternative Module-Specific Endpoint:**
`POST /userCourse/courses/{courseId}/modules/{moduleId}/test/start`

**Description:** Module-specific wrapper that automatically sets context

**Request Body:**
```json
{
  "deviceInfo": {
    "browser": "Chrome 120",
    "os": "Windows 11",
    "screenResolution": "1920x1080"
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "attemptId": "attempt_456",
    "sessionToken": "session_token_xyz",
    "startTime": "2024-01-15T10:00:00Z",
    "endTime": "2024-01-15T10:30:00Z",
    "duration": 1800,
    "questions": [
      {
        "_id": "q_1",
        "questionText": "What is Risk Management?",
        "questionType": "single_select",
        "marks": 4,
        "options": [
          {
            "_id": "opt_1",
            "text": "Process of identifying risks"
          }
        ]
      }
    ],
    "totalQuestions": 25,
    "totalMarks": 100
  }
}
```

### 2.2 Save Answer (Real-time)
**Endpoint:** `POST /userCourse/courses/{courseId}/modules/{moduleId}/test/save-answer`

**Description:** Saves individual answer in real-time during test

**Request Body:**
```json
{
  "attemptId": "attempt_456",
  "questionId": "q_1",
  "answer": {
    "selectedOptions": ["opt_1"],
    "textAnswer": null,
    "fileUpload": null
  },
  "timeSpent": 45,
  "isMarkedForReview": false
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "saved": true,
    "timestamp": "2024-01-15T10:05:45Z"
  }
}
```

### 2.3 Submit Module Test
**Endpoint:** `POST /userCourse/courses/{courseId}/modules/{moduleId}/test/submit`

**Description:** Submits the completed test for evaluation

**Request Body:**
```json
{
  "attemptId": "attempt_456",
  "answers": [
    {
      "questionId": "q_1",
      "selectedOptions": ["opt_1"],
      "timeSpent": 45
    },
    {
      "questionId": "q_2",
      "selectedOptions": ["opt_3", "opt_4"],
      "timeSpent": 60
    }
  ],
  "totalTimeTaken": 1425,
  "submitType": "manual"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "result": {
      "_id": "result_789",
      "attemptId": "attempt_456",
      "score": 88,
      "totalMarks": 100,
      "percentage": 88,
      "passed": true,
      "correctAnswers": 22,
      "incorrectAnswers": 2,
      "unattempted": 1,
      "timeTaken": 1425,
      "positiveMarks": 92,
      "negativeMarks": 4,
      "sectionWiseAnalysis": [
        {
          "sectionId": "section_1",
          "sectionName": "Multiple Choice",
          "score": 44,
          "totalMarks": 50,
          "percentage": 88
        }
      ]
    },
    "moduleProgress": {
      "testPassed": true,
      "canProceed": true,
      "nextModule": {
        "_id": "module_124",
        "title": "Module 2: Advanced Concepts"
      }
    }
  }
}
```

---

## 3. TEST REVIEW & ANALYTICS APIs

### 3.1 Get Test Results with Solutions
**Endpoint:** `GET /userCourse/courses/{courseId}/modules/{moduleId}/test/result/{attemptId}`

**Description:** Retrieves detailed test results with solutions and explanations

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "result": {
      "attemptId": "attempt_456",
      "score": 88,
      "percentage": 88,
      "passed": true,
      "submittedAt": "2024-01-15T10:30:00Z"
    },
    "questions": [
      {
        "_id": "q_1",
        "questionText": "What is Risk Management?",
        "userAnswer": ["opt_1"],
        "correctAnswer": ["opt_1"],
        "isCorrect": true,
        "marksAwarded": 4,
        "explanation": "Risk management is indeed the process of identifying, assessing, and controlling threats.",
        "solution": {
          "text": "The correct answer focuses on the comprehensive approach...",
          "videoUrl": "https://cdn.example.com/solutions/q_1.mp4",
          "referenceLinks": [
            {
              "title": "Risk Management Fundamentals",
              "url": "https://example.com/resources/risk-basics"
            }
          ]
        }
      }
    ],
    "topicWiseAnalysis": [
      {
        "topic": "Risk Identification",
        "correctAnswers": 5,
        "totalQuestions": 6,
        "percentage": 83.33,
        "strength": "good"
      }
    ]
  }
}
```

### 3.2 Get Performance Analytics
**Endpoint:** `GET /userCourse/courses/{courseId}/test-analytics`

**Description:** Retrieves comprehensive test performance analytics across all modules

**Query Parameters:**
- `timeRange` (string): "7d", "30d", "all"
- `moduleId` (string, optional): Filter by specific module

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "overallStats": {
      "totalTestsTaken": 12,
      "averageScore": 82.5,
      "passRate": 91.67,
      "averageTimeTaken": 1200,
      "strongTopics": ["Risk Identification", "Mitigation Strategies"],
      "weakTopics": ["Quantitative Analysis"],
      "trend": "improving"
    },
    "moduleWisePerformance": [
      {
        "moduleId": "module_123",
        "moduleName": "Module 1",
        "attempts": 3,
        "bestScore": 88,
        "averageScore": 80,
        "lastAttemptDate": "2024-01-15T10:30:00Z"
      }
    ],
    "timeAnalysis": {
      "averageTimePerQuestion": 48,
      "fastestQuestionType": "true_false",
      "slowestQuestionType": "case_study"
    },
    "accuracyByDifficulty": {
      "easy": 95,
      "medium": 85,
      "hard": 70
    }
  }
}
```

---

## 4. QUESTION TYPE SPECIFIC APIs

### 4.1 Submit Subjective Answer
**Endpoint:** `POST /userCourse/courses/{courseId}/modules/{moduleId}/test/subjective-answer`

**Description:** Handles submission of essay/subjective type questions

**Request Body:**
```json
{
  "attemptId": "attempt_456",
  "questionId": "q_10",
  "answer": {
    "textAnswer": "Risk management involves several key steps...",
    "wordCount": 250,
    "attachments": [
      {
        "fileName": "diagram.pdf",
        "fileUrl": "https://cdn.example.com/uploads/diagram.pdf",
        "fileSize": 1024000
      }
    ]
  },
  "timeSpent": 300
}
```

### 4.2 Upload File for Question
**Endpoint:** `POST /userCourse/courses/{courseId}/modules/{moduleId}/test/upload`

**Description:** Handles file uploads for questions requiring attachments

**Request:** Multipart/form-data
- `file`: File to upload
- `attemptId`: Test attempt ID
- `questionId`: Question ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "fileUrl": "https://cdn.example.com/uploads/file_xyz.pdf",
    "fileName": "answer_diagram.pdf",
    "fileSize": 2048000,
    "uploadedAt": "2024-01-15T10:15:00Z"
  }
}
```

---

## 5. PROGRESS & CERTIFICATION APIs

### 5.1 Update Module Progress After Test
**Endpoint:** `POST /userCourse/courses/{courseId}/modules/{moduleId}/complete`

**Description:** Marks module as complete after passing the test

**Request Body:**
```json
{
  "testAttemptId": "attempt_456",
  "testPassed": true,
  "score": 88
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "moduleCompleted": true,
    "nextModuleUnlocked": true,
    "courseProgress": {
      "completedModules": 5,
      "totalModules": 10,
      "percentage": 50
    }
  }
}
```

### 5.2 Generate Test Certificate
**Endpoint:** `POST /userCourse/courses/{courseId}/modules/{moduleId}/certificate`

**Description:** Generates certificate for passing module test

**Request Body:**
```json
{
  "attemptId": "attempt_456",
  "certificateType": "module_completion"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "certificateId": "cert_123",
    "certificateUrl": "https://cdn.example.com/certificates/cert_123.pdf",
    "verificationCode": "RISK-2024-001234",
    "issuedAt": "2024-01-15T11:00:00Z",
    "expiresAt": null
  }
}
```

---

## 6. ANTI-CHEATING & MONITORING APIs

### 6.1 Report Test Activity
**Endpoint:** `POST /userCourse/courses/{courseId}/modules/{moduleId}/test/activity`

**Description:** Tracks user activity during test for anti-cheating measures

**Request Body:**
```json
{
  "attemptId": "attempt_456",
  "activityType": "tab_switch",
  "timestamp": "2024-01-15T10:10:00Z",
  "details": {
    "tabSwitchCount": 1,
    "duration": 5000
  }
}
```

### 6.2 Validate Test Session
**Endpoint:** `GET /userCourse/courses/{courseId}/modules/{moduleId}/test/validate-session`

**Description:** Validates active test session

**Query Parameters:**
- `attemptId` (string, required)
- `sessionToken` (string, required)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "valid": true,
    "remainingTime": 1200,
    "warnings": []
  }
}
```

---

## 7. ADAPTIVE TESTING APIs

### 7.1 Get Next Question (Adaptive)
**Endpoint:** `POST /userCourse/courses/{courseId}/modules/{moduleId}/test/next-question`

**Description:** Gets next question based on previous performance (for adaptive tests)

**Request Body:**
```json
{
  "attemptId": "attempt_456",
  "previousQuestionId": "q_5",
  "wasCorrect": true,
  "currentDifficulty": "medium"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "nextQuestion": {
      "_id": "q_6",
      "difficulty": "hard",
      "questionText": "Advanced risk calculation question...",
      "marks": 5
    },
    "progressUpdate": {
      "questionsAnswered": 5,
      "totalQuestions": 25,
      "estimatedScore": 85
    }
  }
}
```

---

## ERROR RESPONSES

### Standard Error Response Format:
```json
{
  "success": false,
  "error": {
    "code": "TEST_NOT_FOUND",
    "message": "The requested test does not exist",
    "details": {
      "testId": "invalid_id"
    }
  }
}
```

### Common Error Codes:
- `UNAUTHORIZED`: User not authenticated
- `FORBIDDEN`: User not enrolled in course
- `TEST_NOT_FOUND`: Test doesn't exist
- `ATTEMPT_LIMIT_EXCEEDED`: Maximum attempts reached
- `TEST_ALREADY_STARTED`: Test session already active
- `TEST_EXPIRED`: Test time limit exceeded
- `INVALID_ANSWER_FORMAT`: Answer format not valid
- `MODULE_LOCKED`: Module prerequisites not met

---

## WEBSOCKET EVENTS (Real-time Updates)

### Connection:
```javascript
ws://api.riskinn.com/test-session?attemptId=attempt_456&token=jwt_token
```

### Events:

**Server to Client:**
- `timeUpdate`: Remaining time update
- `autoSave`: Answer auto-saved confirmation
- `testExpired`: Test time expired
- `forceSubmit`: Force submit triggered

**Client to Server:**
- `saveAnswer`: Save answer in real-time
- `markForReview`: Mark question for review
- `heartbeat`: Keep session alive

---

## RATE LIMITING

- Answer Save: 10 requests per minute
- Test Start: 5 requests per hour
- File Upload: 5 files per test
- Analytics: 100 requests per hour

---

## NOTES FOR BACKEND TEAM

1. **Security Considerations:**
   - Implement JWT token validation on all endpoints
   - Add rate limiting to prevent abuse
   - Encrypt sensitive test data in database
   - Implement session validation for active tests
   - Add IP-based monitoring for suspicious activity

2. **Performance Optimizations:**
   - Cache frequently accessed test configurations
   - Implement pagination for large question sets
   - Use database indexing on attemptId, courseId, moduleId
   - Implement lazy loading for test solutions
   - Use CDN for media content (images, videos)

3. **Data Validation:**
   - Validate answer formats based on question type
   - Ensure time tracking consistency
   - Validate file upload types and sizes
   - Check for duplicate submissions

4. **Logging Requirements:**
   - Log all test starts and submissions
   - Track answer changes with timestamps
   - Monitor unusual activity patterns
   - Record performance metrics

5. **Database Schema Considerations:**
   - Store questions and answers separately
   - Maintain test attempt history
   - Track time spent per question
   - Store draft answers for recovery

6. **Integration Points:**
   - Payment service for premium tests
   - Email service for result notifications
   - Analytics service for detailed reporting
   - CDN for media delivery
   - WebSocket server for real-time features

7. **Testing Requirements:**
   - Load testing for concurrent test-takers
   - Security testing for answer submission
   - Performance testing for large question banks
   - Integration testing with course progress

---

## SHARED vs MODULE-SPECIFIC ENDPOINTS

### When to Use Shared Endpoints
Use the unified `/tests/*` endpoints when:
- Building a common test-taking interface
- Implementing shared analytics dashboards
- Managing question banks across contexts
- Building admin tools for test management

### When to Use Module-Specific Endpoints
Use the `/userCourse/courses/*/modules/*/test/*` endpoints when:
- Integrating tests within course flow
- Tracking module-specific progress
- Enforcing course prerequisites
- Managing course completion certificates

### Migration Strategy
1. **Phase 1**: Implement shared test infrastructure
2. **Phase 2**: Add context-aware wrappers for modules
3. **Phase 3**: Migrate existing test-series to shared model
4. **Phase 4**: Unify analytics and reporting

### Database Schema Recommendations

```javascript
// Unified Test Schema
{
  _id: ObjectId,
  title: String,
  description: String,
  testType: Enum["assessment", "practice", "final", "diagnostic"],
  contextType: Enum["module_test", "test_series", "practice_test"],
  contextId: ObjectId, // References module, test-series, etc.
  courseId: ObjectId, // Only for module tests
  questions: [QuestionSchema],
  configuration: {
    duration: Number,
    passingPercentage: Number,
    attemptsAllowed: Number,
    // ... other settings
  },
  metadata: {
    createdBy: ObjectId,
    createdAt: Date,
    version: String
  }
}

// Test Attempt Schema (Shared)
{
  _id: ObjectId,
  testId: ObjectId,
  userId: ObjectId,
  contextType: String,
  contextId: ObjectId,
  courseId: ObjectId, // For module tests
  startedAt: Date,
  submittedAt: Date,
  answers: [AnswerSchema],
  score: Number,
  percentage: Number,
  passed: Boolean,
  // ... other fields
}
```

---

## APPENDIX: Question Types

Supported question types and their answer formats:

1. **single_select**: Single option selection
2. **multiple_select**: Multiple options selection
3. **true_false**: Boolean answer
4. **fill_blanks**: Text inputs for blanks
5. **matching**: Pair matching
6. **ordering**: Sequence ordering
7. **short_answer**: Brief text response
8. **essay**: Long text response
9. **numerical**: Numeric answer with tolerance
10. **case_study**: Complex scenario-based
11. **file_upload**: File attachment required
12. **code**: Programming code submission

Each type requires specific validation and storage handling.

---

## IMPLEMENTATION PRIORITIES

### Phase 1: Core Test Infrastructure (Week 1-2)
**Priority: CRITICAL**
1. Implement unified test model with context support
2. Create shared test session management
3. Build answer submission and auto-save
4. Implement basic test evaluation engine

### Phase 2: Module Integration (Week 2-3)
**Priority: HIGH**
1. Create module-specific API wrappers
2. Integrate with course progress tracking
3. Implement module completion logic
4. Add prerequisite checking

### Phase 3: Advanced Features (Week 3-4)
**Priority: MEDIUM**
1. Implement adaptive testing
2. Add anti-cheating measures
3. Build comprehensive analytics
4. Create certificate generation

### Phase 4: Optimization (Week 4+)
**Priority: LOW**
1. Performance optimization
2. Caching strategies
3. WebSocket integration
4. Advanced reporting

---

## API VERSIONING STRATEGY

### Current Version: v1
- All endpoints use `/api/v1/` prefix
- Backwards compatibility maintained

### Future Version: v2 (Planned)
- Fully unified test engine
- GraphQL support for complex queries
- Real-time collaboration features
- AI-powered question generation

---

## SUMMARY

This specification outlines a **hybrid approach** that:
1. **Leverages existing test infrastructure** from test-series
2. **Adds course-specific context** for module tests
3. **Provides flexibility** through both shared and specific endpoints
4. **Ensures scalability** through unified data models
5. **Maintains backwards compatibility** during migration

The backend team should prioritize implementing the shared test infrastructure first, then add course-specific wrappers to maintain a clean, maintainable codebase.