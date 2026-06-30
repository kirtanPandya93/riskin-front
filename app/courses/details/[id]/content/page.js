'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import {
    PiArrowLeft,
    PiCaretRight,
    PiCaretDown,
    PiBookOpenText,
    PiPlayCircle,
    PiCheckCircle,
    PiLockSimple,
    PiDownloadSimple,
    PiClock,
    PiListNumbers,
    PiFilePdf,
    PiFileDoc,
    PiSpinnerGap,
    PiMonitor,
    PiSidebarSimple,
    PiX,
    PiHouse,
    PiCertificate,
    PiChartBar,
    PiNote,
    PiVideo,
    PiTestTube,
    PiWarning,
    PiPlay,
    PiPause,
    PiSkipForward,
    PiSkipBack,
    PiCircle
} from 'react-icons/pi';
import LexicalDisplay from '@/components/custom/base/fields/LexicalDisplay';
import { getFromLocalStorage } from '@/utils/localStorageUtils';
import {
    useGetCourseBySlugQuery,
    useGetCourseLearningContentQuery,
    useMarkLessonCompleteMutation,
    useTrackVideoProgressMutation,
    useGetCourseProgressQuery
} from '@/app/lib/redux/features/student/studentCoursesApiSlice';
import { useCheckEnrollmentStatusQuery } from '@/app/lib/redux/features/student/studentCoursesApiSlice';
import ModuleTestModal from '@/components/custom/student/course/ModuleTestModal';

const CourseContentPage = () => {
    const params = useParams();
    const router = useRouter();
    const courseSlug = params.id; // URL param is 'id' but it's actually a slug
    const user = getFromLocalStorage('authToken');
    
    // First get course data to get the actual ID
    const { data: courseData } = useGetCourseBySlugQuery(courseSlug);
    const courseId = courseData?._id;
    
    // State management
    const [selectedModule, setSelectedModule] = useState(null);
    const [selectedLesson, setSelectedLesson] = useState(null);
    const [expandedModules, setExpandedModules] = useState({});
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [videoProgress, setVideoProgress] = useState({});
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const [showModuleTest, setShowModuleTest] = useState(false);
    const [selectedTestModule, setSelectedTestModule] = useState(null);
    const videoRef = useRef(null);
    
    // Check enrollment status first
    const { data: enrollmentData, isLoading: isCheckingEnrollment } = useCheckEnrollmentStatusQuery(courseId, {
        skip: !user || !courseId
    });
    
    // Fetch course content if enrolled
    const { data: courseContent, isLoading: isLoadingContent, error: contentError } = useGetCourseLearningContentQuery(courseId, {
        skip: !enrollmentData?.isEnrolled
    });
    
    // Fetch course progress
    const { data: progressData, isLoading: isLoadingProgress } = useGetCourseProgressQuery(courseId, {
        skip: !enrollmentData?.isEnrolled
    });
    
    // Fetch selected lesson content - Currently not needed as content is embedded in courseContent
    // const { data: lessonContent, isLoading: isLoadingLesson } = useGetLessonContentQuery({
    //     courseId,
    //     moduleId: selectedModule?.id,
    //     lessonId: selectedLesson?.id
    // }, {
    //     skip: !selectedModule || !selectedLesson || !enrollmentData?.isEnrolled
    // });
    
    // Mutations
    const [markLessonComplete] = useMarkLessonCompleteMutation();
    const [trackVideoProgress] = useTrackVideoProgressMutation();
    
    // Initialize first module and lesson on load
    useEffect(() => {
        if (courseContent?.course?.modules?.length > 0 && !selectedModule) {
            const firstModule = courseContent.course.modules[0];
            setSelectedModule(firstModule);
            setExpandedModules({ [firstModule.id]: true });
            
            if (firstModule.lessons?.length > 0) {
                setSelectedLesson(firstModule.lessons[0]);
            }
        }
    }, [courseContent]);
    
    // Redirect if not enrolled
    useEffect(() => {
        if (!isCheckingEnrollment && !enrollmentData?.isEnrolled && user) {
            toast.error('You are not enrolled in this course');
            router.push(`/courses/details/${courseSlug}`);
        } else if (!user) {
            toast.error('Please login to access course content');
            router.push(`/login?redirect=/courses/details/${courseSlug}/content`);
        }
    }, [enrollmentData, isCheckingEnrollment, user, courseSlug, router]);
    
    const handleLessonSelect = (moduleData, lesson) => {
        setSelectedModule(moduleData);
        setSelectedLesson(lesson);
        setIsVideoPlaying(false);
    };
    
    const handleModuleTestClick = (moduleData) => {
        console.log('Module test clicked:', moduleData); // Debug log
        setSelectedTestModule(moduleData);
        setShowModuleTest(true);
    };
    
    const handleTestComplete = (result) => {
        // Refresh progress data after test completion
        toast.success(result.passed ? 'Module test passed!' : 'Module test completed. You can retry if needed.');
        setShowModuleTest(false);
        setSelectedTestModule(null);
        // The progress query will automatically refetch due to invalidation in the mutation
    };
    
    const handleMarkComplete = async () => {
        if (!selectedLesson || !selectedModule) return;
        
        try {
            await markLessonComplete({
                courseId,
                moduleId: selectedModule.id,
                lessonId: selectedLesson.id,
                watchedDuration: videoProgress[selectedLesson.id]?.duration || 0,
                completionPercentage: 100
            }).unwrap();
            
            toast.success('Lesson marked as complete!');
            
            // Find next lesson
            const currentModuleIndex = courseContent.course.modules.findIndex(m => m.id === selectedModule.id);
            const currentLessonIndex = selectedModule.lessons.findIndex(l => l.id === selectedLesson.id);
            
            if (currentLessonIndex < selectedModule.lessons.length - 1) {
                // Next lesson in same module
                setSelectedLesson(selectedModule.lessons[currentLessonIndex + 1]);
            } else if (currentModuleIndex < courseContent.course.modules.length - 1) {
                // First lesson of next module
                const nextModule = courseContent.course.modules[currentModuleIndex + 1];
                setSelectedModule(nextModule);
                setSelectedLesson(nextModule.lessons[0]);
                setExpandedModules(prev => ({ ...prev, [nextModule.id]: true }));
            } else {
                toast.success('Congratulations! You\'ve completed all lessons!');
            }
        } catch (error) {
            toast.error('Failed to mark lesson as complete');
        }
    };
    
    const handleVideoProgress = async (currentTime, totalDuration) => {
        const percentWatched = (currentTime / totalDuration) * 100;
        
        // Update local progress
        setVideoProgress(prev => ({
            ...prev,
            [selectedLesson.id]: {
                currentTime,
                totalDuration,
                percentWatched
            }
        }));
        
        // Track progress every 30 seconds
        if (Math.floor(currentTime) % 30 === 0) {
            try {
                await trackVideoProgress({
                    courseId,
                    moduleId: selectedModule.id,
                    lessonId: selectedLesson.id,
                    currentTime,
                    totalDuration,
                    percentWatched
                }).unwrap();
            } catch (error) {
                console.error('Failed to track video progress:', error);
            }
        }
    };
    
    const toggleModule = (moduleId) => {
        setExpandedModules(prev => ({
            ...prev,
            [moduleId]: !prev[moduleId]
        }));
    };
    
    const formatDuration = (seconds) => {
        if (!seconds) return '0:00';
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };
    
    const getResourceIcon = (fileName) => {
        const extension = fileName.split('.').pop().toLowerCase();
        switch (extension) {
            case 'pdf':
                return PiFilePdf;
            case 'doc':
            case 'docx':
                return PiFileDoc;
            default:
                return PiNote;
        }
    };
    
    const isLessonCompleted = (lessonId) => {
        // Check if lesson is marked as completed in the courseContent data
        const allModules = courseContent?.course?.modules || [];
        for (const mod of allModules) {
            const lesson = mod.lessons?.find(l => l.id === lessonId);
            if (lesson) {
                return lesson.isCompleted || false;
            }
        }
        return false;
    };
    
    const getModuleProgress = (moduleId) => {
        const moduleData = progressData?.modules?.find(m => m.moduleId === moduleId);
        if (moduleData) {
            return moduleData.totalLessons > 0 
                ? Math.round((moduleData.completedLessons / moduleData.totalLessons) * 100) 
                : 0;
        }
        // Fallback to courseContent progress if available
        const courseModule = courseContent?.course?.modules?.find(m => m.id === moduleId);
        if (courseModule?.progress) {
            return courseModule.progress.total > 0 
                ? Math.round((courseModule.progress.completed / courseModule.progress.total) * 100) 
                : 0;
        }
        return 0;
    };
    
    // Loading state
    if (isCheckingEnrollment || isLoadingContent) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiSpinnerGap className="animate-spin text-[#00906D] mx-auto mb-4" size={48} />
                    <p className="text-gray-600">Loading course content...</p>
                </div>
            </div>
        );
    }
    
    // Error state
    if (contentError) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <PiWarning className="text-red-500 mx-auto mb-4" size={48} />
                    <p className="text-red-600 mb-4">Failed to load course content</p>
                    <Link
                        href={`/courses/${courseSlug}`}
                        className="text-[#00906D] hover:underline"
                    >
                        Back to Course Details
                    </Link>
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header - Mobile Optimized */}
            <div className="bg-white border-b sticky top-0 z-20">
                <div className="px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <PiSidebarSimple size={20} className="sm:w-6 sm:h-6" />
                        </button>
                        <Link
                            href={`/courses/details/${courseSlug}`}
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            <PiArrowLeft size={20} />
                            <span className="hidden sm:inline">Back to Course</span>
                        </Link>
                        <div className="hidden md:block">
                            <h1 className="text-lg font-semibold text-gray-900">{courseContent?.course?.title}</h1>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {/* Progress indicator */}
                        {progressData?.overall && (
                            <div className="hidden sm:flex items-center gap-2">
                                <div className="text-sm text-gray-600">Progress:</div>
                                <div className="w-32 bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-[#00906D] h-2 rounded-full transition-all"
                                        style={{ width: `${progressData.overall.percentComplete}%` }}
                                    />
                                </div>
                                <div className="text-sm font-medium text-gray-900">
                                    {progressData.overall.percentComplete}%
                                </div>
                            </div>
                        )}
                        
                        <Link
                            href={`/courses/details/${courseSlug}/progress`}
                            className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00a67e] transition-colors"
                        >
                            <PiChartBar size={20} />
                            <span className="hidden sm:inline">View Progress</span>
                        </Link>
                    </div>
                </div>
            </div>
            
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
            
            <div className="flex h-[calc(100vh-50px)] sm:h-[calc(100vh-64px)]">
                {/* Sidebar - Course Navigation */}
                <aside className={`
                    fixed lg:relative inset-y-0 left-0 z-40 lg:z-0
                    ${isSidebarOpen ? 'w-72 sm:w-80' : 'w-0'} 
                    transition-all duration-300 bg-white border-r overflow-hidden flex-shrink-0
                `}>
                    <div className="w-72 sm:w-80 h-full overflow-y-auto">
                        <div className="p-3 sm:p-4">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="font-semibold text-gray-900">Course Content</h2>
                                <button
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="lg:hidden p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    <PiX size={20} />
                                </button>
                            </div>
                            
                            {/* Modules and Lessons */}
                            <div className="space-y-2">
                                {courseContent?.course?.modules?.map((courseModule, moduleIndex) => (
                                    <div key={courseModule.id} className="border rounded-lg overflow-hidden">
                                        <button
                                            onClick={() => toggleModule(courseModule.id)}
                                            className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                                        >
                                            <div className="flex items-center gap-3 flex-1">
                                                <PiCaretDown
                                                    className={`transition-transform ${expandedModules[courseModule.id] ? 'rotate-180' : ''}`}
                                                    size={16}
                                                />
                                                <div className="text-left flex-1">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        Module {moduleIndex + 1}: {courseModule.title}
                                                    </div>
                                                    <div className="text-xs text-gray-500 mt-1">
                                                        {courseModule.lessons?.length || 0} lessons
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Module Progress */}
                                            <div className="w-12">
                                                <div className="text-xs text-gray-600 text-right">
                                                    {getModuleProgress(courseModule.id)}%
                                                </div>
                                            </div>
                                        </button>
                                        
                                        {expandedModules[courseModule.id] && (
                                            <div className="border-t">
                                                {courseModule.lessons?.map((lesson, lessonIndex) => {
                                                    const isActive = selectedLesson?.id === lesson.id;
                                                    const isCompleted = isLessonCompleted(lesson.id);
                                                    
                                                    return (
                                                        <button
                                                            key={lesson.id}
                                                            onClick={() => handleLessonSelect(courseModule, lesson)}
                                                            className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 ${
                                                                isActive ? 'bg-[#00906D]/10 border-l-2 border-[#00906D]' : ''
                                                            }`}
                                                        >
                                                            <div className="flex-shrink-0">
                                                                {isCompleted ? (
                                                                    <PiCheckCircle className="text-green-500" size={20} />
                                                                ) : isActive ? (
                                                                    <PiPlayCircle className="text-[#00906D]" size={20} />
                                                                ) : (
                                                                    <PiCircle className="text-gray-400" size={20} />
                                                                )}
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="text-sm text-gray-700">
                                                                    {lessonIndex + 1}. {lesson.title}
                                                                </div>
                                                                <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                                                                    {lesson.duration && (
                                                                        <>
                                                                            <PiVideo size={14} />
                                                                            <span>{formatDuration(lesson.duration)}</span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                                
                                                {/* Module Test */}
                                                {/* Temporarily show for all modules in development - remove the true || for production */}
                                                {(true || courseModule.hasTest || courseModule.test || courseModule.assessment) && (
                                                    <button
                                                        onClick={() => handleModuleTestClick(courseModule)}
                                                        className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 border-t"
                                                    >
                                                        <PiTestTube className="text-purple-500" size={20} />
                                                        <div className="flex-1">
                                                            <div className="text-sm text-gray-700">Module Assessment</div>
                                                            <div className="text-xs text-gray-500 mt-1">
                                                                {courseModule.test?.passingScore ? 
                                                                    `Passing Score: ${courseModule.test.passingScore}%` : 
                                                                    'Complete module test'}
                                                            </div>
                                                        </div>
                                                        {progressData?.modules?.find(m => m.moduleId === courseModule.id)?.testPassed && (
                                                            <PiCheckCircle className="text-green-500" size={20} />
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>
                
                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto">
                    {selectedLesson ? (
                        <div className="max-w-5xl mx-auto p-6">
                            {/* Lesson Header */}
                            <div className="mb-6">
                                <div className="text-sm text-gray-500 mb-2">
                                    {selectedModule?.title} • Lesson {selectedModule?.lessons?.findIndex(l => l.id === selectedLesson.id) + 1}
                                </div>
                                <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedLesson.title}</h1>
                                {selectedLesson.description && (
                                    <p className="text-gray-600">{selectedLesson.description}</p>
                                )}
                            </div>
                            
                            {/* Video Player */}
                            {selectedLesson.videoUrl && (
                                <div className="mb-6">
                                    <div className="aspect-video bg-black rounded-lg overflow-hidden">
                                        {selectedLesson.videoType === 'youtube' ? (
                                            <iframe
                                                src={selectedLesson.videoUrl}
                                                className="w-full h-full"
                                                allowFullScreen
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            />
                                        ) : (
                                            <video
                                                ref={videoRef}
                                                src={selectedLesson.videoUrl}
                                                className="w-full h-full"
                                                controls
                                                onTimeUpdate={(e) => {
                                                    const video = e.target;
                                                    handleVideoProgress(video.currentTime, video.duration);
                                                }}
                                                onPlay={() => setIsVideoPlaying(true)}
                                                onPause={() => setIsVideoPlaying(false)}
                                            />
                                        )}
                                    </div>
                                </div>
                            )}
                            
                            {/* Action Buttons */}
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    {!isLessonCompleted(selectedLesson.id) && (
                                        <button
                                            onClick={handleMarkComplete}
                                            className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#00a67e] transition-colors flex items-center gap-2"
                                        >
                                            <PiCheckCircle size={20} />
                                            Mark as Complete
                                        </button>
                                    )}
                                    {isLessonCompleted(selectedLesson.id) && (
                                        <div className="flex items-center gap-2 text-green-600">
                                            <PiCheckCircle size={20} />
                                            <span className="font-medium">Completed</span>
                                        </div>
                                    )}
                                </div>
                                
                                <div className="flex items-center gap-2">
                                    {/* Previous Lesson */}
                                    <button
                                        className="p-2 border rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                                        disabled={!selectedModule || selectedModule.lessons[0].id === selectedLesson.id}
                                    >
                                        <PiSkipBack size={20} />
                                    </button>
                                    {/* Next Lesson */}
                                    <button
                                        className="p-2 border rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                                        disabled={!selectedModule || selectedModule.lessons[selectedModule.lessons.length - 1].id === selectedLesson.id}
                                    >
                                        <PiSkipForward size={20} />
                                    </button>
                                </div>
                            </div>
                            
                            {/* Lesson Content */}
                            {selectedLesson?.content && (
                                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Lesson Content</h2>
                                    <div className="prose prose-gray max-w-none">
                                        <LexicalDisplay contentJsonString={selectedLesson.content} />
                                    </div>
                                </div>
                            )}
                            
                            {/* Resources */}
                            {selectedLesson.resources?.length > 0 && (
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Resources</h2>
                                    <div className="space-y-3">
                                        {selectedLesson.resources.map((resource) => {
                                            const Icon = getResourceIcon(resource.name);
                                            return (
                                                <div
                                                    key={resource.id}
                                                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <Icon className="text-gray-400" size={24} />
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {resource.name}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                {(resource.size / 1024 / 1024).toFixed(2)} MB
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {resource.downloadable && (
                                                        <a
                                                            href={resource.url}
                                                            download
                                                            className="p-2 text-[#00906D] hover:bg-[#00906D]/10 rounded-lg transition-colors"
                                                        >
                                                            <PiDownloadSimple size={20} />
                                                        </a>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <div className="text-center">
                                <PiBookOpenText className="text-gray-300 mx-auto mb-4" size={64} />
                                <p className="text-gray-600 text-lg mb-2">Select a lesson to start learning</p>
                                <p className="text-gray-500 text-sm">Choose a lesson from the sidebar to begin</p>
                            </div>
                        </div>
                    )}
                </main>
            </div>
            
            {/* Module Test Modal */}
            {showModuleTest && selectedTestModule && (
                <ModuleTestModal
                    isOpen={showModuleTest}
                    onClose={() => {
                        setShowModuleTest(false);
                        setSelectedTestModule(null);
                    }}
                    courseId={courseId}
                    moduleId={selectedTestModule.id}
                    moduleTitle={selectedTestModule.title}
                    testId={selectedTestModule.test?.testId}
                    passingScore={selectedTestModule.test?.passingScore || 70}
                    onTestComplete={handleTestComplete}
                />
            )}
        </div>
    );
};

export default CourseContentPage;