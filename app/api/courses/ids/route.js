// app/api/courses/ids/route.js
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Replace with your actual backend URL
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    
    // Try to fetch all courses and extract IDs as a workaround
    // since /courses/ids endpoint doesn't exist on backend
    const response = await fetch(`${baseUrl}/courses`, {
      // Cache for 1 hour
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch courses');
    }

    const courses = await response.json();
    
    // Extract course IDs from the courses array
    // Assuming courses is an array of course objects with courseId field
    let courseIds = [];
    
    if (Array.isArray(courses)) {
      courseIds = courses.map(course => course.courseId || course._id).filter(Boolean);
    } else if (courses.data && Array.isArray(courses.data)) {
      // Sometimes APIs return data in a 'data' field
      courseIds = courses.data.map(course => course.courseId || course._id).filter(Boolean);
    }
    
    return NextResponse.json(courseIds);
  } catch (error) {
    console.error('Error fetching course IDs:', error);
    // Return a fallback array with known course IDs
    // This ensures the site still works even if the API fails
    const fallbackIds = [
      'investment-banking-intensive-certification-summer-bootcamp',
      'ace-frm-2025-live',
      'ace-frm-2025-guided',
      'garp-risk-and-ai-exam-prep',
      'market-risk-bootcamp-excel-python',
      'icaap-ilaap-irrbb-excel',
      'deep-quant-finance',
      'climate-finance-and-risk-summer-bootcamp'
    ];
    return NextResponse.json(fallbackIds, { status: 200 });
  }
}