"use client";

import React, { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';

import {
    DndContext,
    closestCenter, // Or closestCorners, etc.
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext, // Not used directly here, but context is provided by DndContext
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import CourseInfoSection from './subcomponent/forms/CourseInfoSection';
import CourseSettingsSection from './subcomponent/forms/CourseSettingsSection';
import CourseDripSection from './subcomponent/forms/CourseDripSection';
import CoursePriceSection from './subcomponent/forms/CoursePriceSection';
import CourseAdditionalInfoSection from './subcomponent/forms/CourseAdditionalInfoSection';
import CourseBuilderSection from './subcomponent/forms/CourseBuilderSection';
import CourseBuilderType from './subcomponent/forms/courseBuilder/courseBuilderType';


const CourseDetails = () => {
    const [isInfoOpen, setIsInfoOpen] = useState(true);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isDripOpen, setIsDripOpen] = useState(false);
    const [isPriceOpen, setIsPriceOpen] = useState(false);
    const [isAdditionalInfoOpen, setIsAdditionalInfoOpen] = useState(false);
    const [isBuilderOpen, setIsBuilderOpen] = useState(true);
    const [builderType,setBuilderType] = useState('lesson')
    const [isStartDateOpen, setIsStartDateOpen] = useState(false);

    const [viewMode, setViewMode] = useState('form');

    const courseId = ""

    const [courseStructure, setCourseStructure] = useState([
        // --- Sample Risk Management Structure ---
        {
            id: 'topic_intro',
            title: 'Module 1: Introduction to Risk',
            items: [
                { id: 'lesson_what_is_risk', type: 'lesson', title: 'Defining Risk and Uncertainty' },
                { id: 'lesson_types_of_risk', type: 'lesson', title: 'Common Categories of Risk' },
                { id: 'quiz_intro_check', type: 'quiz', title: 'Module 1 Knowledge Check' },
            ]
        },
        {
            id: 'topic_process',
            title: 'Module 2: The Risk Management Process',
            items: [
                { id: 'lesson_process_overview', type: 'lesson', title: 'Overview of the 5 Steps' },
                { id: 'lesson_identification', type: 'lesson', title: 'Techniques for Risk Identification' },
                { id: 'assignment_swot', type: 'assignment', title: 'SWOT Analysis Assignment' },
                { id: 'lesson_analysis_eval', type: 'lesson', title: 'Risk Analysis & Evaluation' },
            ]
        },
        {
            id: 'topic_frameworks',
            title: 'Module 3: Frameworks & Controls',
            items: [] // Example of an empty topic
        }
        // --- End Sample Structure ---
    ]);

    const methods = useForm({
        mode: 'onChange',
        defaultValues: {
            // --- Course Info ---
            courseTitle: 'Introduction to Enterprise Risk Management (ERM)',
            courseSlug: 'intro-enterprise-risk-management', // Example slug
            // Simple Lexical JSON string for a paragraph
            courseAbout: '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Gain a foundational understanding of how organizations manage risks across the entire enterprise to achieve strategic objectives. Learn key concepts, frameworks (like COSO ERM), and the risk management process.","type":"text","version":1}],"direction":"ltr","format":"","indent":0,"type":"paragraph","version":1}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}',
            courseCategory: { value: 'erm', label: 'Enterprise Risk Management (ERM)' }, // Default category (using object)
            courseThumbnail: 'https://via.placeholder.com/700x430.png?text=Course+Thumbnail', // Placeholder URL

            // --- General Settings ---
            maxStudents: 100, // Example limit
            difficultyLevel: { value: 'beginner', label: 'Beginner' }, // Default difficulty (using object)
            isPublic: false, // Not public by default
            enableQA: true, // Q&A enabled by default

            // --- Content Drip ---
            contentDripEnabled: false, // Drip disabled by default
            contentDripType: 'sequential', // Default drip type if enabled

            // --- Pricing ---
            isPaidCourse: true, // Example: Default to Paid
            regularPrice: 4999, // Example price in Rupees (use number)
            discountedPrice: 3499, // Example discount price (use number or null)

            // --- Additional Info ---
            startDate: null, // No specific start date by default
            courseLanguage: { value: 'en', label: 'English' }, // Default language (using object)
            courseRequirements: '-\tBasic understanding of business concepts\n-\tNo prior risk management experience required', // Example requirements (use newline characters)
            whatYoullLearn: '-\tDefine Enterprise Risk Management\n-\tIdentify different types of organizational risks\n-\tUnderstand the COSO ERM framework\n-\tApply the risk management process steps', // Example learning outcomes
            durationHours: 5, // Example duration
            durationMinutes: 30, // Example duration
            courseTags: 'risk management, erm, coso, enterprise risk, governance, compliance, strategy', // Example tags
            targetAudience: '-\tBusiness Managers\n-\tProject Managers\n-\tCompliance Officers\n-\tStudents interested in risk careers', // Example audience
        }
    });

    const { handleSubmit, formState: { errors } } = methods;

    useEffect(() => {
        if (courseId) {
            console.log("Fetching data for course:", courseId);
            // TODO: Fetch full course data including structure
            // const fetchedData = await fetchCourseData(courseId);
            // methods.reset(fetchedData.settings); // Populate form fields
            // setCourseStructure(fetchedData.structure || []); // Populate structure
        }
    }, [courseId, methods]);

    const onSubmit = (data) => {
        console.log("Form Data Submitted:", data);
        // If course is free, ensure prices are null/zero before sending
        const isPaid = data.isPaidCourse;
        const processedData = {
            ...data,
            difficultyLevel: data.difficultyLevel?.value,
            courseCategory: data.courseCategory?.value,
            regularPrice: isPaid ? data.regularPrice : 0, // Set to 0 if free
            discountedPrice: isPaid ? data.discountedPrice : null, // Set to null if free
        };
        // Remove isPaidCourse field itself if API doesn't expect it
        // delete processedData.isPaidCourse;

        console.log("Processed Data for API:", processedData);
        // ** TODO: Replace console.log with your actual API call to save data **
        // Example:
        // try {
        //   const response = await fetch('/api/courses', { method: 'POST', body: JSON.stringify(data) });
        //   // Handle response
        // } catch (error) {
        //   // Handle error
        // }
    };

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor)
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (!over) return;

        if (active.id === over.id) return;

        const isDraggingTopic = courseStructure.some(topic => topic.id === active.id);

        setCourseStructure((prevStructure) => {
            let newStructure = JSON.parse(JSON.stringify(prevStructure)); // Deep copy

            if (isDraggingTopic) {
                // --- Reordering TOPICS ---
                const oldIndex = newStructure.findIndex(topic => topic.id === active.id);
                const newIndex = newStructure.findIndex(topic => topic.id === over.id);

                if (oldIndex !== -1 && newIndex !== -1) {
                    newStructure = arrayMove(newStructure, oldIndex, newIndex);
                }
            } else {
                // Find source and destination topics and item indices
                let sourceTopicIndex = -1;
                let sourceItemIndex = -1;
                let destinationTopicIndex = -1;
                let destinationItemIndex = -1;
                let draggedItem = null;

                // Find source
                newStructure.forEach((topic, tIndex) => {
                    const itemIndex = topic.items.findIndex(item => item.id === active.id);
                    if (itemIndex !== -1) {
                        sourceTopicIndex = tIndex;
                        sourceItemIndex = itemIndex;
                        draggedItem = topic.items[itemIndex];
                    }
                });

                newStructure.forEach((topic, tIndex) => {
                    const itemIndex = topic.items.findIndex(item => item.id === over.id);
                    if (itemIndex !== -1) {
                        destinationTopicIndex = tIndex;
                        destinationItemIndex = itemIndex;
                    }
                });

                if (destinationTopicIndex === -1) {
                    const topicIndex = newStructure.findIndex(topic => topic.id === over.id);
                    if (topicIndex !== -1) {
                        destinationTopicIndex = topicIndex;
                        destinationItemIndex = newStructure[topicIndex].items.length;
                    }
                }


                // If valid source and destination found
                if (draggedItem && sourceTopicIndex !== -1 && destinationTopicIndex !== -1 && destinationItemIndex !== -1) {
                    // Remove item from source
                    newStructure[sourceTopicIndex].items.splice(sourceItemIndex, 1);

                    // Add item to destination
                    // Ensure items array exists
                    if (!newStructure[destinationTopicIndex].items) {
                        newStructure[destinationTopicIndex].items = [];
                    }
                    newStructure[destinationTopicIndex].items.splice(destinationItemIndex, 0, draggedItem);
                } else {
                    console.warn("dnd-kit: Could not determine valid drop for item.");
                    return prevStructure;
                }
            }
            // TODO: Persist newStructure order via API
            console.log("New Structure Order:", newStructure);
            return newStructure;
        });
    };

    // --- Handler to switch to builder view ---
    const launchBuilderHandler = (context = {}) => {
        setViewMode('builder');
    };

    if (viewMode === 'builder') {
        return (
            <CourseBuilderType
                type={builderType}
                setViewMode={(e)=>{setViewMode(e)}}
            />
        );
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col md:w-[70%] w-[100%] md:mx-[0px] px-[20px]  gap-4'>
                    <p className='text-[24px] font-extrabold'> Create Course</p>

                    <CourseInfoSection
                        isOpen={isInfoOpen}
                        onToggle={() => setIsInfoOpen(!isInfoOpen)}
                    />

                    <CourseBuilderSection
                        isOpen={isBuilderOpen}
                        onToggle={() => setIsBuilderOpen(!isBuilderOpen)}
                        onLaunchBuilder={launchBuilderHandler} // Pass the handler
                        courseStructure={courseStructure} // Pass current structure data
                        setBuilderType={setBuilderType}
                    />

                    <CourseSettingsSection
                        isOpen={isSettingsOpen}
                        onToggle={() => setIsSettingsOpen(!isSettingsOpen)}
                    />

                    <CourseDripSection
                        isOpen={isDripOpen}
                        onToggle={() => setIsDripOpen(!isDripOpen)}
                    />

                    <CoursePriceSection isOpen={isPriceOpen} onToggle={() => setIsPriceOpen(!isPriceOpen)} />

                    <CourseAdditionalInfoSection
                        isOpen={isAdditionalInfoOpen}
                        onToggle={() => setIsAdditionalInfoOpen(!isAdditionalInfoOpen)}
                        isDateOpen={isStartDateOpen} // Pass date picker state down
                        setDateOpen={setIsStartDateOpen} // Pass date picker setter down
                    />



                    <div className='flex flex-row justify-between mt-4 gap-4'>
                        <button
                            type="button"
                            className="w-[40%] font-semibold px-6 py-2 bg-[#00906D] text-white rounded-md hover:bg-[#2a6154] focus:outline-none focus:ring-2 focus:ring-[#2a6154] focus:ring-offset-2"
                        >
                            Preview
                        </button>
                        <button
                            type="submit"
                            className="w-[60%] font-semibold px-6 py-2 bg-[#00906D] text-white rounded-md hover:bg-[#2a6154] focus:outline-none focus:ring-2 focus:ring-[#2a6154] focus:ring-offset-2"
                        >
                            Save Course Info
                        </button>
                    </div>
                </form>
            </FormProvider>
        </DndContext>
    );
}

export default CourseDetails;