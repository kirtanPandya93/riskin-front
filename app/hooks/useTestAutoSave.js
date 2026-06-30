// useTestAutoSave Hook
// Custom hook for auto-saving test answers with debouncing and retry logic

import { useState, useEffect, useRef, useCallback } from 'react';
import { useSaveTestAnswerMutation } from '@/app/lib/redux/features/student/studentCoursesApiSlice';
import { formatAnswer } from '@/app/services/moduleTestService';
import { isRetryableError, retryApiCall } from '@/app/utils/apiErrorHandler';

/**
 * Custom hook for auto-saving test answers
 * @param {Object} config - Configuration object
 * @returns {Object} Hook state and methods
 */
export const useTestAutoSave = (config = {}) => {
    const {
        courseId,
        moduleId,
        attemptId,
        enabled = true,
        debounceDelay = 2000, // 2 seconds
        maxRetries = 3,
        onSaveSuccess = null,
        onSaveError = null,
        onSaveStart = null
    } = config;

    // State
    const [isSaving, setIsSaving] = useState(false);
    const [lastSavedAt, setLastSavedAt] = useState(null);
    const [saveQueue, setSaveQueue] = useState([]);
    const [failedSaves, setFailedSaves] = useState([]);
    const [saveStatus, setSaveStatus] = useState('idle'); // idle, saving, saved, error

    // Refs
    const debounceTimerRef = useRef(null);
    const saveQueueRef = useRef([]);
    const retryTimerRef = useRef(null);

    // API mutation
    const [saveTestAnswer] = useSaveTestAnswerMutation();

    /**
     * Save a single answer
     */
    const saveAnswer = useCallback(async (answerData) => {
        if (!courseId || !moduleId || !attemptId || !enabled) {
            return { success: false, error: 'Missing required parameters' };
        }

        try {
            setIsSaving(true);
            setSaveStatus('saving');
            
            if (onSaveStart) {
                onSaveStart(answerData);
            }

            const result = await retryApiCall(
                () => saveTestAnswer({
                    courseId,
                    moduleId,
                    attemptId,
                    ...answerData
                }).unwrap(),
                maxRetries
            );

            setLastSavedAt(new Date());
            setSaveStatus('saved');
            setIsSaving(false);

            if (onSaveSuccess) {
                onSaveSuccess(result);
            }

            return { success: true, data: result };
        } catch (error) {
            setSaveStatus('error');
            setIsSaving(false);
            
            // Add to failed saves queue for retry
            setFailedSaves(prev => [...prev, { ...answerData, error }]);

            if (onSaveError) {
                onSaveError(error);
            }

            return { success: false, error };
        }
    }, [courseId, moduleId, attemptId, enabled, saveTestAnswer, maxRetries, onSaveStart, onSaveSuccess, onSaveError]);

    /**
     * Queue an answer for saving with debouncing
     */
    const queueAnswer = useCallback((questionId, answer, questionType, options = {}) => {
        if (!enabled) return;

        const answerData = {
            questionId,
            answer: formatAnswer(questionType, answer),
            timeSpent: options.timeSpent || 0,
            isMarkedForReview: options.isMarkedForReview || false
        };

        // Clear existing debounce timer
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        // Add to queue
        saveQueueRef.current = [
            ...saveQueueRef.current.filter(item => item.questionId !== questionId),
            answerData
        ];
        setSaveQueue(saveQueueRef.current);

        // Set new debounce timer
        debounceTimerRef.current = setTimeout(() => {
            processSaveQueue();
        }, debounceDelay);
    }, [enabled, debounceDelay]);

    /**
     * Process the save queue
     */
    const processSaveQueue = useCallback(async () => {
        if (saveQueueRef.current.length === 0) return;

        const itemsToSave = [...saveQueueRef.current];
        saveQueueRef.current = [];
        setSaveQueue([]);

        // Save all queued items
        const savePromises = itemsToSave.map(item => saveAnswer(item));
        const results = await Promise.allSettled(savePromises);

        // Check for failures
        const failures = results
            .map((result, index) => ({
                ...itemsToSave[index],
                failed: result.status === 'rejected'
            }))
            .filter(item => item.failed);

        if (failures.length > 0) {
            setFailedSaves(prev => [...prev, ...failures]);
            scheduleRetry();
        }
    }, [saveAnswer]);

    /**
     * Force save all pending answers immediately
     */
    const forceSaveAll = useCallback(async () => {
        // Clear debounce timer
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        // Process current queue
        await processSaveQueue();

        // Retry failed saves
        if (failedSaves.length > 0) {
            await retryFailedSaves();
        }
    }, [processSaveQueue, failedSaves]);

    /**
     * Retry failed saves
     */
    const retryFailedSaves = useCallback(async () => {
        if (failedSaves.length === 0) return;

        const itemsToRetry = [...failedSaves];
        setFailedSaves([]);

        const retryPromises = itemsToRetry.map(item => saveAnswer(item));
        const results = await Promise.allSettled(retryPromises);

        // Check for persistent failures
        const persistentFailures = results
            .map((result, index) => ({
                ...itemsToRetry[index],
                failed: result.status === 'rejected'
            }))
            .filter(item => item.failed);

        if (persistentFailures.length > 0) {
            setFailedSaves(persistentFailures);
            
            // Schedule another retry if errors are retryable
            const hasRetryableErrors = persistentFailures.some(item => 
                isRetryableError(item.error)
            );
            
            if (hasRetryableErrors) {
                scheduleRetry();
            }
        }
    }, [failedSaves, saveAnswer]);

    /**
     * Schedule retry for failed saves
     */
    const scheduleRetry = useCallback(() => {
        if (retryTimerRef.current) {
            clearTimeout(retryTimerRef.current);
        }

        retryTimerRef.current = setTimeout(() => {
            retryFailedSaves();
        }, 5000); // Retry after 5 seconds
    }, [retryFailedSaves]);

    /**
     * Clear all pending saves
     */
    const clearPendingSaves = useCallback(() => {
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }
        if (retryTimerRef.current) {
            clearTimeout(retryTimerRef.current);
        }
        saveQueueRef.current = [];
        setSaveQueue([]);
        setFailedSaves([]);
        setSaveStatus('idle');
    }, []);

    /**
     * Get save statistics
     */
    const getSaveStats = useCallback(() => {
        return {
            pending: saveQueue.length,
            failed: failedSaves.length,
            lastSavedAt,
            isSaving,
            saveStatus
        };
    }, [saveQueue.length, failedSaves.length, lastSavedAt, isSaving, saveStatus]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
            if (retryTimerRef.current) {
                clearTimeout(retryTimerRef.current);
            }
        };
    }, []);

    // Auto-retry failed saves periodically
    useEffect(() => {
        if (failedSaves.length > 0 && enabled) {
            scheduleRetry();
        }
    }, [failedSaves.length, enabled, scheduleRetry]);

    return {
        // Methods
        queueAnswer,
        saveAnswer,
        forceSaveAll,
        retryFailedSaves,
        clearPendingSaves,
        
        // State
        isSaving,
        lastSavedAt,
        saveQueue,
        failedSaves,
        saveStatus,
        
        // Utils
        getSaveStats
    };
};

/**
 * Hook for tracking time spent on questions
 */
export const useQuestionTimeTracking = () => {
    const [timeTracking, setTimeTracking] = useState({});
    const startTimeRef = useRef({});

    /**
     * Start tracking time for a question
     */
    const startTracking = useCallback((questionId) => {
        startTimeRef.current[questionId] = Date.now();
    }, []);

    /**
     * Stop tracking and return time spent
     */
    const stopTracking = useCallback((questionId) => {
        const startTime = startTimeRef.current[questionId];
        if (!startTime) return 0;

        const timeSpent = Math.floor((Date.now() - startTime) / 1000);
        
        setTimeTracking(prev => ({
            ...prev,
            [questionId]: (prev[questionId] || 0) + timeSpent
        }));

        delete startTimeRef.current[questionId];
        return timeSpent;
    }, []);

    /**
     * Get total time spent on a question
     */
    const getTimeSpent = useCallback((questionId) => {
        const tracked = timeTracking[questionId] || 0;
        const current = startTimeRef.current[questionId];
        
        if (current) {
            return tracked + Math.floor((Date.now() - current) / 1000);
        }
        
        return tracked;
    }, [timeTracking]);

    /**
     * Get all time tracking data
     */
    const getAllTimeTracking = useCallback(() => {
        const result = { ...timeTracking };
        
        // Add current tracking sessions
        Object.entries(startTimeRef.current).forEach(([questionId, startTime]) => {
            const timeSpent = Math.floor((Date.now() - startTime) / 1000);
            result[questionId] = (result[questionId] || 0) + timeSpent;
        });
        
        return result;
    }, [timeTracking]);

    /**
     * Reset tracking for a question
     */
    const resetTracking = useCallback((questionId) => {
        setTimeTracking(prev => {
            const updated = { ...prev };
            delete updated[questionId];
            return updated;
        });
        delete startTimeRef.current[questionId];
    }, []);

    /**
     * Reset all tracking
     */
    const resetAllTracking = useCallback(() => {
        setTimeTracking({});
        startTimeRef.current = {};
    }, []);

    return {
        startTracking,
        stopTracking,
        getTimeSpent,
        getAllTimeTracking,
        resetTracking,
        resetAllTracking,
        timeTracking
    };
};

export default useTestAutoSave;