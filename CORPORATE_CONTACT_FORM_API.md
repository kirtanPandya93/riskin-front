# Corporate Solutions Contact Form API Documentation

## Overview
This document outlines the API requirements for the Corporate Solutions contact form submission endpoint used in the `ContactFormSection` component.

## API Endpoint

### Submit Corporate Inquiry
**Endpoint:** `POST /corporate-inquiry/submit`  
**Base URL:** As defined in `baseUrl` from `@/app/lib/redux/features/api/apiSlice`

## Request

### Headers
```json
{
  "Content-Type": "application/json"
}
```

### Request Body
```json
{
  "name": "string",           // Required - Full name of the person
  "email": "string",          // Required - Business email address
  "phone": "string",          // Required - Phone number with country code
  "company": "string",        // Required - Company/Organization name
  "designation": "string",    // Required - Job title/role
  "interestedIn": "string",   // Required - One of: "training", "solutions", "mentoring", "all"
  "message": "string",        // Optional - Additional message/requirements
  "source": "string",         // Auto-filled - "corporate-solutions-page"
  "timestamp": "string"       // Auto-filled - ISO 8601 format datetime
}
```

### Field Validations
- **name**: Minimum 2 characters
- **email**: Valid email format (regex: `/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i`)
- **phone**: Valid phone number (validated by react-phone-input-2)
- **company**: Required, non-empty string
- **designation**: Required, non-empty string
- **interestedIn**: Must be one of the predefined values
- **message**: Optional, can be empty string

### Interest Options
```javascript
const interestedInOptions = [
  { value: 'training', label: 'Corporate Training Programs' },
  { value: 'solutions', label: 'Risk Solutions & Frameworks' },
  { value: 'mentoring', label: 'Mentoring & Capability Building' },
  { value: 'all', label: 'Complete Partnership' }
];
```

## Response

### Success Response
**Status Code:** 200 OK

```json
{
  "success": true,
  "message": "Inquiry submitted successfully",
  "data": {
    "inquiryId": "string",     // Unique identifier for the inquiry
    "timestamp": "string",      // Server timestamp
    "estimatedResponse": "24 hours"
  }
}
```

### Error Responses

#### Validation Error
**Status Code:** 400 Bad Request
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "field": "error message"
  }
}
```

#### Server Error
**Status Code:** 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error",
  "message": "Failed to process inquiry"
}
```

## Implementation Notes

### Frontend Integration
The form uses:
- **react-hook-form** for form state management
- **FormField** component from `@/components/custom/base/fields/formField`
- **react-toastify** for notifications

### Success Handling
On successful submission:
1. Display success toast: "Thank you! We'll contact you within 24 hours."
2. Reset the form to clear all fields
3. Log success to console (in development)

### Error Handling
On error:
1. Display error toast: "Failed to submit. Please try again or call us directly."
2. Log error to console
3. Keep form data intact for retry

### Contact Information (for fallback)
If the form fails, users can contact directly:
- **India:** +91 885 970 2673
- **Global:** +1 415 960 7534
- **Email:** ripul.dutt@riskinn.com

## Backend Requirements

### Email Notification
Upon successful submission, the backend should:
1. Send notification email to the Risk Inn team
2. Send confirmation email to the user (optional)

### Data Storage
Store inquiry data in database with:
- Unique inquiry ID
- All form fields
- Submission timestamp
- IP address (for security)
- User agent (for analytics)

### Response Time
- API response should be under 2 seconds
- Email notifications can be queued for async processing

### Security Considerations
1. Implement rate limiting (max 5 submissions per IP per hour)
2. Validate all input fields server-side
3. Sanitize input to prevent XSS attacks
4. Implement CAPTCHA for production (optional)
5. Log all submissions for audit trail

## Sample cURL Request

```bash
curl -X POST "https://api.riskinn.com/corporate-inquiry/submit" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@company.com",
    "phone": "+918859702673",
    "company": "ABC Bank Ltd",
    "designation": "Chief Risk Officer",
    "interestedIn": "training",
    "message": "Interested in credit risk modeling training for our team of 20 analysts",
    "source": "corporate-solutions-page",
    "timestamp": "2024-01-15T10:30:00.000Z"
  }'
```

## Environment Variables Required
```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=notifications@riskinn.com
SMTP_PASS=your_password
NOTIFICATION_EMAIL=ripul.dutt@riskinn.com
DATABASE_URL=your_database_connection_string
```

## Monitoring & Analytics
Track:
- Total submissions per day/week/month
- Conversion rate (submissions vs page visits)
- Most selected "interestedIn" options
- Average response time
- Error rate