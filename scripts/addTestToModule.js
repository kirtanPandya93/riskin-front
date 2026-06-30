// Script to add test configuration to course modules
// This is for development/testing purposes

const sampleModuleWithTest = {
    id: "module-1755610836325",
    title: "Introduction to Risk Management",
    description: "Learn the fundamentals of risk management",
    order: 0,
    lessons: [
        // ... existing lessons
    ],
    // Add test configuration
    hasTest: true,
    test: {
        testId: "test_123", // This would be a real test ID from the database
        type: "linked", // or "custom"
        title: "Module 1 Assessment",
        description: "Test your understanding of risk management basics",
        duration: 30, // in minutes
        passingScore: 70, // percentage
        attempts: 3, // max attempts allowed
        questions: 10 // number of questions
    }
};

// Alternative structure (simpler)
const simpleModuleWithTest = {
    id: "module-xyz",
    title: "Module Title",
    hasTest: true, // This flag alone should show the test button
    // test details will be fetched via API when needed
};

console.log('Sample module structure with test:');
console.log(JSON.stringify(sampleModuleWithTest, null, 2));

// To use this in your course data:
// 1. Add hasTest: true to any module that should have a test
// 2. Optionally add the test object with configuration
// 3. The test button will appear in the sidebar

export { sampleModuleWithTest, simpleModuleWithTest };