// components/custom/student/test-series/TestTimer.js
import React, { useState, useEffect, useCallback } from 'react';
import { PiClock, PiWarning } from 'react-icons/pi';

const TestTimer = ({ duration, startTime, isPaused, onTimeUp, onTimeUpdate }) => {
    const [timeRemaining, setTimeRemaining] = useState(duration);
    const [isWarning, setIsWarning] = useState(false);
    const [isCritical, setIsCritical] = useState(false);
    
    useEffect(() => {
        if (isPaused) return;
        
        const timer = setInterval(() => {
            const elapsed = Math.floor((Date.now() - new Date(startTime).getTime()) / 1000);
            const remaining = Math.max(0, duration - elapsed);
            
            setTimeRemaining(remaining);
            
            // Update parent component
            if (onTimeUpdate) {
                onTimeUpdate(remaining);
            }
            
            // Set warning states
            if (remaining <= 300 && remaining > 60) { // 5 minutes warning
                setIsWarning(true);
            } else if (remaining <= 60) { // 1 minute critical
                setIsCritical(true);
                setIsWarning(false);
            }
            
            // Time up
            if (remaining === 0) {
                clearInterval(timer);
                if (onTimeUp) {
                    onTimeUp();
                }
            }
        }, 1000);
        
        return () => clearInterval(timer);
    }, [duration, startTime, isPaused, onTimeUp, onTimeUpdate]);
    
    // Format time display
    const formatTime = useCallback((seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        } else {
            return `${minutes}:${secs.toString().padStart(2, '0')}`;
        }
    }, []);
    
    // Get timer color based on time remaining
    const getTimerClass = () => {
        if (isCritical) return 'text-red-600 animate-pulse';
        if (isWarning) return 'text-orange-600';
        return 'text-gray-700';
    };
    
    return (
        <div className={`flex items-center gap-2 font-medium ${getTimerClass()}`}>
            {isCritical ? (
                <PiWarning size={20} className="animate-pulse" />
            ) : (
                <PiClock size={20} />
            )}
            <span className="text-lg tabular-nums">
                {formatTime(timeRemaining)}
            </span>
            {isPaused && (
                <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
                    PAUSED
                </span>
            )}
        </div>
    );
};

export default TestTimer;