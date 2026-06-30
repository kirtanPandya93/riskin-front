# Corporate Inquiry API - Frontend Integration Guide

## Overview
This document provides integration details for the Corporate Inquiry API endpoints for frontend developers.

## Base Configuration
- **Base URL**: Use the `baseUrl` configured in your `@/app/lib/redux/features/api/apiSlice`
- **Content Type**: `application/json`

## API Endpoints

### 1. Submit Corporate Inquiry (Public)
Submit a new corporate inquiry from the Corporate Solutions page.

**Endpoint**: `POST /api/v1/corporate-inquiry/submit`

**Request Headers**:
```json
{
  "Content-Type": "application/json"
}
```

**Request Body**:
```json
{
  "name": "string",           // Required - Min 2 characters
  "email": "string",          // Required - Valid email format
  "phone": "string",          // Required - Phone with country code
  "company": "string",        // Required - Company name
  "designation": "string",    // Required - Job title/role
  "interestedIn": "string",   // Required - One of: "training", "solutions", "mentoring", "all"
  "message": "string",        // Optional - Additional message
  "source": "string",         // Optional - Defaults to "corporate-solutions-page"
  "timestamp": "string"       // Optional - ISO 8601 format
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Inquiry submitted successfully",
  "data": {
    "inquiryId": "CORP-XXXXXXXX-XXXXXX",
    "timestamp": "2024-01-15T10:30:00.000Z",
    "estimatedResponse": "24 hours"
  }
}
```

**Error Responses**:

*Validation Error (400)*:
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "email": "Please enter a valid email address",
    "name": "Name must be at least 2 characters"
  }
}
```

*Rate Limit Error (429)*:
```json
{
  "success": false,
  "error": "Too many requests",
  "message": "You have exceeded the maximum number of submissions. Please try again later or contact us directly."
}
```

*Server Error (500)*:
```json
{
  "success": false,
  "error": "Internal server error",
  "message": "Failed to process inquiry"
}
```

## Frontend Implementation Example

### Using Fetch API
```javascript
const submitCorporateInquiry = async (formData) => {
  try {
    const response = await fetch(`${baseUrl}/api/v1/corporate-inquiry/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        source: 'corporate-solutions-page',
        timestamp: new Date().toISOString()
      })
    });

    const data = await response.json();

    if (response.ok) {
      // Success
      toast.success("Thank you! We'll contact you within 24 hours.");
      // Reset form
      return data;
    } else {
      // Handle errors
      if (response.status === 400 && data.details) {
        // Show validation errors
        Object.entries(data.details).forEach(([field, error]) => {
          // Set field error
          setFieldError(field, error);
        });
      } else if (response.status === 429) {
        toast.error(data.message);
      } else {
        toast.error("Failed to submit. Please try again or call us directly.");
      }
      throw new Error(data.error || 'Submission failed');
    }
  } catch (error) {
    console.error('Error submitting inquiry:', error);
    toast.error("Failed to submit. Please try again or call us directly.");
    throw error;
  }
};
```

### Using RTK Query (Redux Toolkit)
```javascript
// In your API slice
export const corporateInquiryApi = createApi({
  reducerPath: 'corporateInquiryApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: baseUrl,
    prepareHeaders: (headers) => {
      headers.set('content-type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    submitCorporateInquiry: builder.mutation({
      query: (inquiryData) => ({
        url: '/api/v1/corporate-inquiry/submit',
        method: 'POST',
        body: {
          ...inquiryData,
          source: 'corporate-solutions-page',
          timestamp: new Date().toISOString()
        }
      }),
    }),
  }),
});

export const { useSubmitCorporateInquiryMutation } = corporateInquiryApi;

// In your component
const [submitInquiry, { isLoading, error }] = useSubmitCorporateInquiryMutation();

const handleSubmit = async (formData) => {
  try {
    const result = await submitInquiry(formData).unwrap();
    toast.success("Thank you! We'll contact you within 24 hours.");
    // Reset form
  } catch (err) {
    if (err.data?.details) {
      // Handle validation errors
      Object.entries(err.data.details).forEach(([field, error]) => {
        setError(field, { message: error });
      });
    } else {
      toast.error("Failed to submit. Please try again or call us directly.");
    }
  }
};
```

## Form Validation Rules

### Client-side Validation
```javascript
const validationRules = {
  name: {
    required: "Name is required",
    minLength: {
      value: 2,
      message: "Name must be at least 2 characters"
    }
  },
  email: {
    required: "Email is required",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: "Please enter a valid email address"
    }
  },
  phone: {
    required: "Phone number is required"
  },
  company: {
    required: "Company name is required"
  },
  designation: {
    required: "Designation is required"
  },
  interestedIn: {
    required: "Please select an area of interest",
    validate: value => 
      ['training', 'solutions', 'mentoring', 'all'].includes(value) || 
      "Please select a valid option"
  }
};
```

## Interest Options for Dropdown
```javascript
const interestedInOptions = [
  { value: 'training', label: 'Corporate Training Programs' },
  { value: 'solutions', label: 'Risk Solutions & Frameworks' },
  { value: 'mentoring', label: 'Mentoring & Capability Building' },
  { value: 'all', label: 'Complete Partnership' }
];
```

## Rate Limiting
- Maximum 5 submissions per IP address per hour
- If rate limit is exceeded, show fallback contact information

## Fallback Contact Information
If the form fails or rate limit is reached:
```javascript
const fallbackContact = {
  india: '+91 885 970 2673',
  global: '+1 415 960 7534',
  email: 'ripul.dutt@riskinn.com'
};
```

## Success Flow
1. Submit form data to API
2. On success, display toast: "Thank you! We'll contact you within 24 hours."
3. Clear/reset the form
4. Store inquiry ID if needed for tracking

## Error Handling Flow
1. **Validation Errors (400)**: Display field-specific errors
2. **Rate Limit (429)**: Show rate limit message and fallback contacts
3. **Server Error (500)**: Show generic error with fallback contacts
4. **Network Error**: Show offline message with fallback contacts

## Testing the Integration

### Test Data
```json
{
  "name": "John Doe",
  "email": "john.doe@company.com",
  "phone": "+918859702673",
  "company": "ABC Bank Ltd",
  "designation": "Chief Risk Officer",
  "interestedIn": "training",
  "message": "Interested in credit risk modeling training for our team"
}
```

### cURL Command for Testing
```bash
curl -X POST "http://localhost:5000/api/v1/corporate-inquiry/submit" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@company.com",
    "phone": "+918859702673",
    "company": "ABC Bank Ltd",
    "designation": "Chief Risk Officer",
    "interestedIn": "training",
    "message": "Interested in credit risk modeling training",
    "source": "corporate-solutions-page",
    "timestamp": "2024-01-15T10:30:00.000Z"
  }'
```

## Admin Endpoints (Protected - Requires Authentication)

### Get All Inquiries
**Endpoint**: `GET /api/v1/corporate-inquiry`
**Query Parameters**:
- `status`: Filter by status (new, contacted, in-progress, converted, archived)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)
- `sortBy`: Sort field (default: createdAt)
- `sortOrder`: asc or desc (default: desc)

### Get Single Inquiry
**Endpoint**: `GET /api/v1/corporate-inquiry/:id`

### Update Inquiry Status
**Endpoint**: `PUT /api/v1/corporate-inquiry/:id`
**Body**:
```json
{
  "status": "contacted",
  "notes": "Initial call made",
  "assignedTo": "userId",
  "followUpDate": "2024-01-20T10:00:00.000Z"
}
```

### Delete Inquiry
**Endpoint**: `DELETE /api/v1/corporate-inquiry/:id`

## Notes
- All timestamps are in ISO 8601 format
- Phone numbers should include country code
- The API implements rate limiting to prevent spam
- Inquiry IDs are auto-generated in format: CORP-XXXXXXXX-XXXXXX
- Email addresses are stored in lowercase for consistency