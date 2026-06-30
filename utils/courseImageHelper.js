import CourseImg1 from "@/public/homepage/productRail/FRM_L1_1.jpeg";
import CourseImg2 from "@/public/homepage/productRail/FRM_L1_group.jpg";
import CourseImg3 from "@/public/homepage/productRail/FRM_L2_1.jpeg";
import CourseImg4 from "@/public/homepage/productRail/FRM_L2_group.jpeg";
import CourseImg5 from "@/public/homepage/ecosystem/coaching_.jpeg";
import CourseImg6 from "@/public/homepage/ecosystem/ITS1.png";

import CourseImg7 from "@/public/homepage/productRail/Product1.jpeg";
import CourseImg8 from "@/public/homepage/productRail/Product2.jpeg";
import CourseImg9 from "@/public/homepage/productRail/Product3.jpeg";
import CourseImg10 from "@/public/homepage/productRail/Product4.jpeg";
import CourseImg11 from "@/public/homepage/productRail/FRM_L2_Mock.jpeg";
import CourseImg12 from "@/public/homepage/productRail/FRM2_Guided_Prep.jpeg";
import PlaceholderMentorImage from '@/public/team/team_placeholder.jpg';


const courseImages = {
    'FRM_L1_1.jpeg': CourseImg1,
    'FRM_L1_group.jpg': CourseImg2,
    'FRM_L2_1.jpeg': CourseImg3,
    'FRM_L2_group.jpeg': CourseImg4,
    'coaching_.jpg': CourseImg5,
    'ITS1.png': CourseImg6,
    'Product1.jpeg': CourseImg7,
    'Product2.jpeg': CourseImg8,
    'Product3.jpeg': CourseImg9,
    'Product4.jpeg': CourseImg10,
    'FRM_L2_Mock.jpeg': CourseImg11,
    'FRM2_Guided_Prep.jpeg': CourseImg12
};

export const getCourseImage = (identifier) => {
    // If identifier is already a valid URL or path, return it
    if (typeof identifier === 'string' && identifier) {
        // Check if it's an external URL
        if (identifier.startsWith('http://') || identifier.startsWith('https://')) {
            return identifier;
        }
        
        // Check if it's an absolute path starting with /
        if (identifier.startsWith('/')) {
            return identifier;
        }
        
        // Check if it matches a known course image key
        if (courseImages[identifier]) {
            return courseImages[identifier];
        }
        
        // Try to extract filename from path and match with courseImages
        const filename = identifier.split('/').pop();
        if (filename && courseImages[filename]) {
            return courseImages[filename];
        }
    }
    
    // If no identifier or no match found, return placeholder
    console.warn(`Course image not found for identifier: "${identifier}". Using placeholder.`);
    return PlaceholderMentorImage; // Return a default placeholder
};
