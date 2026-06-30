import IBCertificate from "@/public/certificates/IBCertificate.jpeg";

const certificateMapping = {
    // Map by course ID
    'investment-banking-intensive-certification-summer-bootcamp': IBCertificate,
    
    // Also map by filename for flexibility
    'IBCertificate.jpeg': IBCertificate,
};

export const getCertificateImage = (courseId) => {
    if (!courseId) {
        return null;
    }
    
    // Check if certificate exists for this course ID
    if (certificateMapping[courseId]) {
        return certificateMapping[courseId];
    }
    
    // Return null if no certificate found (will show default certificate)
    return null;
};