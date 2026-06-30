"use client";

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useForm, FormProvider } from 'react-hook-form';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TestSeriesInfoSection from './subcomponent/TestSeriesInfoSection';
import TestSeriesBuilderSection from './subcomponent/TestSeriesBuilderSection';
import TestSeriesPriceSection from './subcomponent/TestSeriesPriceSection';
import TestSeriesSettingsSection from './subcomponent/TestSeriesSettingsSection';
import TestSeriesDefaultQuizSettingsSection from './subcomponent/TestSeriesDefaultQuizSettingsSection';
import QuickTestBuilder from '../courses/subcomponent/forms/courseBuilder/builderTypes/quickTestBuilder';


// --- Placeholder for Quiz Builder UI (e.g., QuickTestBuilder) ---
const ActualQuizBuilderUI = ({ quizIndexToEdit, initialQuizData, onSaveQuiz, onCancel }) => {

    return (
        <QuickTestBuilder
            onClose={onCancel}
            setViewMode={() => { onCancel }}
            onSubmitQuiz={() => onSaveQuiz({ title: `Saved ${quizIndexToEdit !== null ? 'Quiz ' + (quizIndexToEdit + 1) : 'New Quiz'}`, /* include actual saved data */ }, quizIndexToEdit)}
        />
        // <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        //     <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full">
        //         <h2 className="text-xl font-bold mb-4">{quizIndexToEdit !== null ? `Edit Quiz ${quizIndexToEdit + 1}` : 'Add New Quiz'}</h2>
        //         <QuickTestBuilder 
        //         onClose={onCancel}
        //         setViewMode={()=>{onCancel}}
        //         onSubmitQuiz={() => onSaveQuiz({ title: `Saved ${quizIndexToEdit !== null ? 'Quiz ' + (quizIndexToEdit + 1) : 'New Quiz'}`, /* include actual saved data */ }, quizIndexToEdit)}
        //         />
        //         <p className='text-xs mb-2'>Initial Data: {JSON.stringify(initialQuizData)}</p>
        //         <div className="flex justify-end gap-3">
        //             <button type="button" onClick={onCancel} className='px-4 py-2 border rounded'>Cancel</button>
        //             <button type="button" onClick={()=>{}} className='px-4 py-2 bg-blue-600 text-white rounded'>Save Placeholder Quiz</button>
        //         </div>
        //     </div>
        // </div>
    );
};
ActualQuizBuilderUI.propTypes = { quizIndexToEdit: PropTypes.number, initialQuizData: PropTypes.object, onSaveQuiz: PropTypes.func, onCancel: PropTypes.func };
// --- End Placeholder ---


// --- Main Test Series Form Component ---
const TestSeriesDetails = ({ testSeriesId }) => { // Pass ID if editing

    // --- Accordion States ---
    const [isInfoOpen, setIsInfoOpen] = useState(true);
    const [isBuilderOpen, setIsBuilderOpen] = useState(true);
    const [isPriceOpen, setIsPriceOpen] = useState(true);
    const [isSettingsOpen, setIsSettingsOpen] = useState(true);
    const [isDefaultsOpen, setIsDefaultsOpen] = useState(false); // Optional section default closed

    // --- Date Picker States ---
    const [isStartDateOpen, setIsStartDateOpen] = useState(false);
    const [isEndDateOpen, setIsEndDateOpen] = useState(false);

    // --- Builder/Modal States ---
    const [viewMode, setViewMode] = useState('form'); // 'form' or 'quizBuilder'
    const [editingQuizIndex, setEditingQuizIndex] = useState(null); // Index of quiz being edited, or null if adding new

    // --- Separate State for Test Series Structure (Array of Quiz objects/IDs) ---
    const [testSeriesStructure, setTestSeriesStructure] = useState([]); // { id: string, title?: string }[]

    // --- RHF Setup for Test Series Settings ---
    const methods = useForm({
        mode: 'onChange',
        defaultValues: {
            // --- Test Series Info ---
            testSeriesTitle: '',
            testSeriesSlug: '',
            testSeriesDescription: '', // Lexical JSON String
            testSeriesCategory: null,
            testSeriesThumbnail: '', // URL String

            // --- Pricing ---
            isPaidTestSeries: false,
            seriesRegularPrice: null,
            seriesDiscountedPrice: null,

            // --- Settings & Publication ---
            seriesStatus: { value: 'draft', label: 'Draft' }, // Default status
            accessDurationValue: 0,
            accessDurationUnit: { value: 'unlimited', label: 'Unlimited' },
            seriesStartDate: null,
            seriesEndDate: null,
            enrollmentLimit: 0,

            // --- Optional Default Quiz Settings ---
            defaultSettings: {
                timeLimitValue: 0,
                hideTimeDisplay: false,
                feedbackMode: 'default',
                attemptsAllowed: 0,
                passingScorePercent: 50,
            },

            // *** NOTE: The actual array of quizzes (testSeriesStructure) is managed separately ***
        },
    });
    const { handleSubmit, formState: { isSubmitting }, reset, getValues, setValue } = methods; // Added getValues, setValue


    // --- Fetch initial data ---
    useEffect(() => {
        if (testSeriesId) {
            // const fetchedData = await fetchTestSeriesData(testSeriesId);
            // const { structure, settings } = fetchedData;
            const settings = { /* ... fetched settings data ... */ }; // Populate this matching defaultValues
            const structure = [ /* ... fetched structure array [{id, title?}, ...] ... */]; // Populate this

            reset(settings); // Reset RHF form with fetched settings
            setTestSeriesStructure(structure || []); // Set structure state
        } else {
            // Optionally reset form if needed when switching from edit to add
            // reset();
            // setTestSeriesStructure([]);
        }
    }, [testSeriesId, reset]);


    // --- Form Submission (Saves Settings Only) ---
    const onSettingsSubmit = (settingsData) => {
        console.log("Test Series Settings Data Submitted:", settingsData);
        const processedData = {
            ...settingsData,
            testSeriesCategory: settingsData.testSeriesCategory?.value,
            seriesStatus: settingsData.seriesStatus?.value,
            accessDurationUnit: settingsData.accessDurationUnit?.value,
            // Handle 'unlimited' duration unit? e.g., set value to 0 or null
            accessDurationValue: settingsData.accessDurationUnit?.value === 'unlimited' ? 0 : settingsData.accessDurationValue,
        };
    };


    // --- Builder Launch / Quiz Add/Edit Logic ---
    const launchQuizBuilder = (context = {}) => {
        const { mode, quizId, index } = context; // mode = 'add' or 'edit', index needed for edit
        setEditingQuizIndex(mode === 'edit' ? index : null); // Set index only if editing
        setViewMode('quizBuilder');
    };

    const handleQuizSave = (quizData, index) => {
        setTestSeriesStructure(currentStructure => {
            const newStructure = [...currentStructure];
            if (index !== null && index >= 0 && index < newStructure.length) {
                // Update existing quiz (replace object at index - ensure ID persists if needed)
                newStructure[index] = { ...newStructure[index], ...quizData, id: newStructure[index].id }; // Merge, keep original ID
            } else {
                // Add new quiz (assign a real ID here or on backend)
                newStructure.push({ id: `quiz_${Date.now()}`, ...quizData });
            }
            // TODO: API call to save the updated testSeriesStructure array or individual quiz
            return newStructure;
        });
        setViewMode('form'); // Close builder
        setEditingQuizIndex(null);
    };

    const handleQuizCancel = () => {
        setViewMode('form'); // Close builder
        setEditingQuizIndex(null);
    };

    const handleRemoveQuizFromSeries = (quizIdToRemove) => {
        setTestSeriesStructure(currentStructure =>
            currentStructure.filter(quiz => quiz.id !== quizIdToRemove)
        );
        // TODO: API call to update the testSeriesStructure array
    };


    // --- Drag-and-Drop Handler for Quizzes ---
    const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));
    const handleQuizDragEnd = (event) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            setTestSeriesStructure((items) => {
                const oldIndex = items.findIndex(item => item.id === active.id);
                const newIndex = items.findIndex(item => item.id === over.id);
                if (oldIndex === -1 || newIndex === -1) return items; // Should not happen
                // TODO: API call to save new order
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    // --- Options (Example - Fetch these or define statically) ---
    const categoryOptions = [{ value: 'risk-mgt', label: 'Risk Management' }, /* ... */];


    // --- Render based on viewMode ---
    if (viewMode === 'quizBuilder') {
        const initialQuizData = editingQuizIndex !== null
            ? testSeriesStructure[editingQuizIndex]
            : null; // Pass null for adding
        return (
            <ActualQuizBuilderUI
                quizIndexToEdit={editingQuizIndex}
                initialQuizData={initialQuizData}
                onSaveQuiz={handleQuizSave} // Function to update structure state
                onCancel={handleQuizCancel} // Function to close builder
            />
        );
    }

    // --- Render Form View ---
    return (
        // DndContext for reordering quizzes in the builder section
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleQuizDragEnd}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSettingsSubmit)} className='flex flex-col w-full md:w-[70%] lg:w-[60%] mx-auto gap-6 mb-6'>
                <p className='text-[24px] font-extrabold'> Create Test Series</p>

                    {/* Render Sections */}
                    <TestSeriesInfoSection
                        isOpen={isInfoOpen}
                        onToggle={() => setIsInfoOpen(!isInfoOpen)}
                        categoryOptions={categoryOptions} // Pass options
                    />

                    {/* Pass structure state and handlers */}
                    <TestSeriesBuilderSection
                        isOpen={isBuilderOpen}
                        onToggle={() => setIsBuilderOpen(!isBuilderOpen)}
                        onLaunchBuilder={launchQuizBuilder}
                        testSeriesStructure={testSeriesStructure}
                        onRemoveQuiz={handleRemoveQuizFromSeries}
                    />

                    <TestSeriesPriceSection
                        isOpen={isPriceOpen}
                        onToggle={() => setIsPriceOpen(!isPriceOpen)}
                    />

                    <TestSeriesSettingsSection
                        isOpen={isSettingsOpen}
                        onToggle={() => setIsSettingsOpen(!isSettingsOpen)}
                        isStartDateOpen={isStartDateOpen}
                        setStartDateOpen={setIsStartDateOpen}
                        isEndDateOpen={isEndDateOpen}
                        setEndDateOpen={setIsEndDateOpen}
                    />

                    <TestSeriesDefaultQuizSettingsSection
                        isOpen={isDefaultsOpen}
                        onToggle={() => setIsDefaultsOpen(!isDefaultsOpen)}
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
                            {isSubmitting ? 'Saving Settings...' : 'Save Test Series Settings'}
                        </button>
                    </div>

                </form>
            </FormProvider>
        </DndContext>
    );
}

export default TestSeriesDetails;