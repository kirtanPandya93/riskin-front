import React from 'react'
import { IoCheckmark } from 'react-icons/io5';
import UploadTips from '../../base/card/uploadTips';

const TestSeriesUploadTips = () => {

    const tips = [
        'Set the Course Price option or make it free.',
        'Standard size for the course thumbnail is 700x430.',
        'Video section controls the course overview video.',
        'Course Builder is where you create & organize a course.',
        'Add Topics in the Course Builder section to create lessons, quizzes, and assignments.',
        'Prerequisites refers to the fundamental courses to complete before taking this particular course.',
        'Information from the Additional Data section shows up on the course single page.'
    ]
    return (
        <UploadTips tips={tips}/>
    );
}

export default TestSeriesUploadTips;