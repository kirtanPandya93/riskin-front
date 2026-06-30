'use client';

import React, { useState, useEffect } from 'react';
import {
    PiX,
    PiMagnifyingGlass,
    PiPlus,
    PiUpload,
    PiDownload,
    PiEye,
    PiPencilSimple,
    PiTrash,
    PiListNumbers,
    PiBookOpen,
    PiFileCsv,
    PiFileText,
    PiCopy,
    PiCheckCircle,
    PiWarning
} from 'react-icons/pi';
import { toast } from 'react-hot-toast';
import { useGetQuestionsQuery } from '@/app/lib/redux/features/questions/questionsApiSlice';
import { QuestionCard } from './QuestionBankModalSubComponents/QuestionCardInModal';
import { QuestionCreateForm } from './QuestionBankModalSubComponents/QuestionCreateForm';
import { jsonTemplate as jsonTemplate1 } from './QuestionBankModalSubComponents/jsonTemplate';
import { csvContent as csvContent1 } from './QuestionBankModalSubComponents/csvContent';


const QuestionBankModal = ({ isOpen, onClose, onSelectQuestions, sectionName }) => {
    const [activeTab, setActiveTab] = useState('existing');
    const [localQuestions, setLocalQuestions] = useState([]);
    const [selectedQuestions, setSelectedQuestions] = useState([]);
    const [editingQuestionIndex, setEditingQuestionIndex] = useState(null);
    const [isCreatingQuestion, setIsCreatingQuestion] = useState(false);

    // Search and filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSubject, setFilterSubject] = useState('');
    const [filterDifficulty, setFilterDifficulty] = useState('');
    const [filterType, setFilterType] = useState('');

    const [createdQuestionsSearch, setCreatedQuestionsSearch] = useState('');
    const [createdQuestionsFilter, setCreatedQuestionsFilter] = useState({
        type: '',
        difficulty: ''
    });

    // Fetch existing questions
    const { data: existingQuestionsData, isLoading } = useGetQuestionsQuery({
        search: searchTerm,
        subject: filterSubject,
        difficulty: filterDifficulty,
        questionType: filterType,
        page: 1,
        limit: 100
    });

    const existingQuestions = existingQuestionsData?.questions || [];

    // Helper function to extract plain text from Lexical editor state
    const extractPlainTextFromLexical = (editorState) => {
        let text = '';
        const traverse = (node) => {
            if (node.type === 'text') {
                text += node.text;
            } else if (node.type === 'linebreak') {
                text += '\n';
            } else if (node.type === 'paragraph') {
                if (text.length > 0 && !text.endsWith('\n')) {
                    text += '\n';
                }
            } else if (node.type === 'formula') {
                text += `[Formula: ${node.formula || 'mathematical expression'}]`;
            }

            if (node.children) {
                node.children.forEach(child => traverse(child));
            }
        };

        if (editorState?.root?.children) {
            editorState.root.children.forEach(child => traverse(child));
        }

        return text.trim() || 'Question text';
    };

    useEffect(() => {
        if (isOpen) {
            setLocalQuestions([]);
            setSelectedQuestions([]);
            setEditingQuestionIndex(null);
            setIsCreatingQuestion(false);
        }
    }, [isOpen]);

    const handleAddQuestions = () => {
        const questionsToAdd = [...selectedQuestions];

        // Add all local questions that aren't already selected
        localQuestions.forEach(q => {
            if (!selectedQuestions.find(sq => sq._id === q._id)) {
                questionsToAdd.push(q);
            }
        });

        if (questionsToAdd.length === 0) {
            toast.error('Please select or create at least one question');
            return;
        }

        onSelectQuestions(questionsToAdd);
        onClose();
        toast.success(`${questionsToAdd.length} question(s) added to ${sectionName}`);
    };

    const handleCreateQuestion = (data) => {
        // Validate question has content
        if (!data.questionHtml || data.questionHtml === '{}' || data.questionHtml === '""') {
            toast.error('Please enter question text');
            return;
        }

        // Extract plain text from Lexical content
        let plainQuestionText = data.questionText || '';
        if (data.questionHtml) {
            try {
                const editorState = JSON.parse(data.questionHtml);
                plainQuestionText = extractPlainTextFromLexical(editorState);

                if (!plainQuestionText || plainQuestionText.trim() === '') {
                    toast.error('Question text cannot be empty');
                    return;
                }
            } catch (e) {
                console.error('Error parsing question HTML:', e);
                toast.error('Invalid question format');
                return;
            }
        }

        // Validate question type specific requirements
        if (data.type === 'MCQ' || data.type === 'Multiple Select') {
            const validOptions = data.options?.filter(opt => {
                if (opt.textHtml) {
                    try {
                        const optionState = JSON.parse(opt.textHtml);
                        const optionText = extractPlainTextFromLexical(optionState);
                        return optionText && optionText.trim() !== '';
                    } catch {
                        return false;
                    }
                }
                return opt.text && opt.text.trim() !== '';
            }) || [];

            if (validOptions.length < 2) {
                toast.error('Please provide at least 2 valid options');
                return;
            }

            const hasCorrectAnswer = validOptions.some(opt => opt.isCorrect);
            if (!hasCorrectAnswer) {
                toast.error('Please mark at least one option as correct');
                return;
            }

            if (data.type === 'MCQ') {
                const correctCount = validOptions.filter(opt => opt.isCorrect).length;
                if (correctCount > 1) {
                    toast.error('MCQ questions can only have one correct answer');
                    return;
                }
            }

            data.options = validOptions;
        } else if (data.type === 'True/False') {
            if (!data.correctAnswer) {
                toast.error('Please select the correct answer');
                return;
            }
        } else if (data.type === 'Numerical') {
            if (!data.correctAnswer || isNaN(parseFloat(data.correctAnswer))) {
                toast.error('Please enter a valid numerical answer');
                return;
            }
        } else if (data.type === 'Fill in the Blank') {
            if (!data.correctAnswer || data.correctAnswer.trim() === '') {
                toast.error('Please enter the correct answer');
                return;
            }
        } else if (data.type === 'Subjective') {
            if (!data.correctAnswer || data.correctAnswer.trim() === '') {
                toast.error('Please provide answer guidelines');
                return;
            }
        }

        if (!data.marks || data.marks <= 0) {
            toast.error('Marks must be greater than 0');
            return;
        }

        let plainSolutionText = data.solution || '';
        if (data.solutionHtml) {
            try {
                const solutionState = JSON.parse(data.solutionHtml);
                plainSolutionText = extractPlainTextFromLexical(solutionState);
            } catch (e) {
                console.error('Error parsing solution HTML:', e);
                plainSolutionText = data.solution || '';
            }
        }

        const newQuestion = {
            _id: `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            questionText: plainQuestionText,
            questionHtml: data.questionHtml || '',
            type: data.type,
            difficulty: data.difficulty,
            subject: data.subject || '',
            topic: data.topic || '',
            marks: parseInt(data.marks),
            tags: data.tags || [],
            solution: plainSolutionText,
            solutionHtml: data.solutionHtml || '',
            isLocal: true,
            createdAt: new Date().toISOString(),
            ...getQuestionSpecificData(data)
        };

        if (editingQuestionIndex !== null) {
            const updatedQuestions = [...localQuestions];
            updatedQuestions[editingQuestionIndex] = newQuestion;
            setLocalQuestions(updatedQuestions);
            toast.success('Question updated successfully');
        } else {
            setLocalQuestions([...localQuestions, newQuestion]);
            toast.success('Question created successfully');
        }

        resetQuestionForm();
    };

    const getFilteredCreatedQuestions = () => {
        return localQuestions.filter(question => {
            if (createdQuestionsSearch) {
                const searchLower = createdQuestionsSearch.toLowerCase();
                const matchesSearch =
                    question.questionText.toLowerCase().includes(searchLower) ||
                    question.subject?.toLowerCase().includes(searchLower) ||
                    question.topic?.toLowerCase().includes(searchLower) ||
                    question.tags?.some(tag => tag.toLowerCase().includes(searchLower));

                if (!matchesSearch) return false;
            }

            if (createdQuestionsFilter.type && question.type !== createdQuestionsFilter.type) {
                return false;
            }

            if (createdQuestionsFilter.difficulty && question.difficulty !== createdQuestionsFilter.difficulty) {
                return false;
            }

            return true;
        });
    };

    const getQuestionSpecificData = (data) => {
        switch (data.type) {
            case 'MCQ':
            case 'Multiple Select':
                return {
                    options: data.options.filter(opt => opt.text && opt.text.trim()).map(opt => ({
                        text: opt.text,
                        textHtml: opt.textHtml || '',
                        isCorrect: opt.isCorrect
                    }))
                };
            case 'True/False':
                return { correctAnswer: data.correctAnswer === 'true' };
            case 'Numerical':
                return { correctAnswer: parseFloat(data.correctAnswer) };
            case 'Fill in the Blank':
                return { correctAnswer: data.correctAnswer };
            case 'Subjective':
                return { answerGuidelines: data.correctAnswer };
            default:
                return {};
        }
    };

    const resetQuestionForm = () => {
        setIsCreatingQuestion(false);
        setEditingQuestionIndex(null);
    };

    const editQuestion = (index) => {
        const question = localQuestions[index];
        setEditingQuestionIndex(index);
        setIsCreatingQuestion(true);
    };

    const deleteQuestion = (index) => {
        const updatedQuestions = localQuestions.filter((_, i) => i !== index);
        setLocalQuestions(updatedQuestions);
        toast.success('Question deleted successfully');
    };

    const duplicateQuestion = (index) => {
        const questionToDuplicate = { ...localQuestions[index] };
        questionToDuplicate._id = `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        questionToDuplicate.questionText += ' (Copy)';
        setLocalQuestions([...localQuestions, questionToDuplicate]);
        toast.success('Question duplicated successfully');
    };

    const toggleQuestionSelection = (question) => {
        const isSelected = selectedQuestions.find(q => q._id === question._id);

        if (isSelected) {
            setSelectedQuestions(selectedQuestions.filter(q => q._id !== question._id));
        } else {
            setSelectedQuestions([...selectedQuestions, question]);
        }
    };

    const isQuestionSelected = (questionId) => {
        return selectedQuestions.some(q => q._id === questionId);
    };

    const handleBulkImport = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast.error('File size must be less than 5MB');
            event.target.value = '';
            return;
        }

        // Helper function to convert plain text to Lexical JSON
        const convertTextToLexicalJson = (text) => {
            if (!text) return '';

            const lexicalDoc = {
                root: {
                    children: [
                        {
                            children: [
                                {
                                    detail: 0,
                                    format: 0,
                                    mode: "normal",
                                    style: "",
                                    text: text,
                                    type: "text",
                                    version: 1
                                }
                            ],
                            direction: "ltr",
                            format: "",
                            indent: 0,
                            type: "paragraph",
                            version: 1
                        }
                    ],
                    direction: "ltr",
                    format: "",
                    indent: 0,
                    type: "root",
                    version: 1
                }
            };

            return JSON.stringify(lexicalDoc);
        };

        // Helper function to parse CSV line considering quoted values
        const parseCSVLine = (line) => {
            const result = [];
            let current = '';
            let inQuotes = false;

            for (let i = 0; i < line.length; i++) {
                const char = line[i];

                if (char === '"') {
                    inQuotes = !inQuotes;
                } else if (char === ',' && !inQuotes) {
                    result.push(current);
                    current = '';
                } else {
                    current += char;
                }
            }

            result.push(current);
            return result;
        };

        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                let importedQuestions = [];
                const errors = [];

                if (file.type === 'application/json' || file.name.endsWith('.json')) {
                    // JSON Import
                    let jsonData;
                    try {
                        jsonData = JSON.parse(e.target.result);
                    } catch (parseError) {
                        toast.error('Invalid JSON format');
                        return;
                    }

                    const questionsArray = Array.isArray(jsonData) ? jsonData : [jsonData];

                    questionsArray.forEach((q, index) => {
                        try {
                            // Validate required fields
                            if (!q.questionText || q.questionText.trim() === '') {
                                errors.push(`Question ${index + 1}: Missing question text`);
                                return;
                            }

                            // Create base question object
                            const question = {
                                _id: `temp_${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
                                questionText: q.questionText.trim(),
                                questionHtml: q.questionHtml || convertTextToLexicalJson(q.questionText.trim()),
                                type: q.type || 'MCQ',
                                difficulty: q.difficulty || 'Medium',
                                subject: q.subject || '',
                                topic: q.topic || '',
                                marks: parseInt(q.marks) || 4,
                                tags: Array.isArray(q.tags) ? q.tags : [],
                                explanation: q.explanation || q.solution || '',
                                explanationHtml: q.explanationHtml || q.solutionHtml || (q.explanation || q.solution ? convertTextToLexicalJson(q.explanation || q.solution) : ''),
                                isLocal: true,
                                createdAt: new Date().toISOString()
                            };

                            // Handle question type specific fields
                            if (question.type === 'MCQ' || question.type === 'Multiple Select') {
                                if (!q.options || !Array.isArray(q.options) || q.options.length < 2) {
                                    errors.push(`Question ${index + 1}: MCQ/Multiple Select must have at least 2 options`);
                                    return;
                                }

                                question.options = q.options.map(opt => ({
                                    text: opt.text || '',
                                    textHtml: opt.textHtml || convertTextToLexicalJson(opt.text || ''),
                                    isCorrect: !!opt.isCorrect
                                }));

                                const hasCorrect = question.options.some(opt => opt.isCorrect);
                                if (!hasCorrect) {
                                    errors.push(`Question ${index + 1}: No correct answer marked`);
                                    return;
                                }
                            } else if (question.type === 'True/False') {
                                // Convert boolean to string for form compatibility
                                question.correctAnswer = String(q.correctAnswer) === 'true' ? 'true' : 'false';
                            } else if (question.type === 'Numerical') {
                                if (q.correctAnswer === undefined || q.correctAnswer === null) {
                                    errors.push(`Question ${index + 1}: Missing correct answer for numerical question`);
                                    return;
                                }
                                question.correctAnswer = String(q.correctAnswer);
                                // Handle answerRange with min/max
                                if (q.answerRange && typeof q.answerRange === 'object') {
                                    question.answerRange = {
                                        min: parseFloat(q.answerRange.min) || undefined,
                                        max: parseFloat(q.answerRange.max) || undefined
                                    };
                                }
                            } else if (question.type === 'Fill in the Blank') {
                                if (!q.correctAnswer) {
                                    errors.push(`Question ${index + 1}: Missing correct answer`);
                                    return;
                                }
                                question.correctAnswer = q.correctAnswer;
                                if (q.blanks) {
                                    question.blanks = q.blanks;
                                }
                            } else if (question.type === 'Subjective') {
                                question.correctAnswer = q.correctAnswer || '';
                                question.maxWords = parseInt(q.maxWords) || undefined;
                            }

                            importedQuestions.push(question);
                        } catch (err) {
                            errors.push(`Question ${index + 1}: ${err.message}`);
                        }
                    });

                } else if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
                    // CSV Import
                    const lines = e.target.result.split('\n').filter(line => line.trim());

                    if (lines.length < 2) {
                        toast.error('CSV file must have headers and at least one question');
                        return;
                    }

                    // Skip header line
                    for (let i = 1; i < lines.length; i++) {
                        try {
                            const values = parseCSVLine(lines[i]);

                            // Check if line has minimum required fields
                            if (values.length < 8) {
                                errors.push(`Row ${i + 1}: Insufficient data`);
                                continue;
                            }

                            const questionText = values[0]?.trim();
                            if (!questionText) {
                                errors.push(`Row ${i + 1}: Missing question text`);
                                continue;
                            }

                            const questionType = values[1]?.trim() || 'MCQ';
                            const explanationText = values[7]?.trim() || '';

                            // Create base question object
                            const question = {
                                _id: `temp_${Date.now()}_${i}_${Math.random().toString(36).substr(2, 9)}`,
                                questionText: questionText,
                                questionHtml: convertTextToLexicalJson(questionText),
                                type: questionType,
                                difficulty: values[2]?.trim() || 'Medium',
                                subject: values[3]?.trim() || '',
                                topic: values[4]?.trim() || '',
                                marks: parseInt(values[5]) || 4,
                                tags: values[6]?.trim() ? values[6].split(';').map(t => t.trim()).filter(t => t) : [],
                                explanation: explanationText,
                                explanationHtml: explanationText ? convertTextToLexicalJson(explanationText) : '',
                                isLocal: true,
                                createdAt: new Date().toISOString()
                            };

                            // Handle different question types
                            if (questionType === 'MCQ' || questionType === 'Multiple Select') {
                                question.options = [];

                                // Options start at index 12 (after Correct Answer column)
                                let optionIndex = 12;
                                while (optionIndex < values.length - 1 && question.options.length < 10) {
                                    const optionText = values[optionIndex]?.trim();
                                    const isCorrectStr = values[optionIndex + 1]?.trim()?.toLowerCase();

                                    if (optionText) {
                                        question.options.push({
                                            text: optionText,
                                            textHtml: convertTextToLexicalJson(optionText),
                                            isCorrect: isCorrectStr === 'true' || isCorrectStr === '1' || isCorrectStr === 'yes'
                                        });
                                    }
                                    optionIndex += 2;
                                }

                                if (question.options.length < 2) {
                                    errors.push(`Row ${i + 1}: MCQ/Multiple Select must have at least 2 options`);
                                    continue;
                                }

                                if (!question.options.some(opt => opt.isCorrect)) {
                                    errors.push(`Row ${i + 1}: No correct answer marked`);
                                    continue;
                                }
                            } else if (questionType === 'True/False') {
                                // correctAnswer is in column 11
                                const answer = values[11]?.trim()?.toLowerCase();
                                question.correctAnswer = (answer === 'true' || answer === '1' || answer === 'yes') ? 'true' : 'false';
                            } else if (questionType === 'Numerical') {
                                // correctAnswer is in column 11
                                const numAnswer = values[11]?.trim();
                                if (!numAnswer || isNaN(parseFloat(numAnswer))) {
                                    errors.push(`Row ${i + 1}: Invalid numerical answer`);
                                    continue;
                                }
                                question.correctAnswer = numAnswer;

                                // Handle answerRange from columns 8 and 9
                                const minVal = values[8]?.trim();
                                const maxVal = values[9]?.trim();
                                if (minVal && maxVal) {
                                    question.answerRange = {
                                        min: parseFloat(minVal),
                                        max: parseFloat(maxVal)
                                    };
                                }
                            } else if (questionType === 'Fill in the Blank') {
                                // correctAnswer is in column 11
                                question.correctAnswer = values[11]?.trim() || '';
                                if (!question.correctAnswer) {
                                    errors.push(`Row ${i + 1}: Missing correct answer`);
                                    continue;
                                }
                            } else if (questionType === 'Subjective') {
                                // maxWords is in column 10
                                const maxWordsValue = values[10]?.trim();
                                if (maxWordsValue && !isNaN(parseInt(maxWordsValue))) {
                                    question.maxWords = parseInt(maxWordsValue);
                                }
                                // correctAnswer (answer guidelines) is in column 11
                                question.correctAnswer = values[11]?.trim() || '';
                            }

                            importedQuestions.push(question);
                        } catch (err) {
                            errors.push(`Row ${i + 1}: ${err.message}`);
                            console.error(`Error processing row ${i + 1}:`, err);
                        }
                    }
                } else {
                    toast.error('Unsupported file format. Please use CSV or JSON.');
                    return;
                }

                // Show results
                if (errors.length > 0) {
                    console.error('Import errors:', errors);
                    toast.error(
                        <div>
                            <p className="font-medium">Import completed with errors:</p>
                            <ul className="mt-1 text-sm list-disc list-inside">
                                {errors.slice(0, 3).map((err, idx) => (
                                    <li key={idx}>{err}</li>
                                ))}
                                {errors.length > 3 && <li>...and {errors.length - 3} more errors</li>}
                            </ul>
                        </div>,
                        { duration: 5000 }
                    );
                }

                if (importedQuestions.length > 0) {
                    setLocalQuestions(prev => [...prev, ...importedQuestions]);
                    toast.success(`${importedQuestions.length} questions imported successfully`);
                    setActiveTab('create'); // Switch to create tab to show imported questions
                } else {
                    toast.error('No valid questions found in the file');
                }

            } catch (error) {
                console.error('Import error:', error);
                toast.error(`Error parsing file: ${error.message}`);
            }
        };

        reader.onerror = () => {
            toast.error('Error reading file');
        };

        reader.readAsText(file);
        event.target.value = ''; // Reset input
    };


    // Helper function to parse CSV line considering quoted values
    const parseCSVLine = (line) => {
        const result = [];
        let current = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const char = line[i];

            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                result.push(current);
                current = '';
            } else {
                current += char;
            }
        }

        result.push(current);
        return result;
    };

    const downloadTemplate = () => {
        const csvContent = csvContent1.join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'frm_questions_template.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        toast.success('FRM questions template downloaded successfully');
    };

    const downloadJSONTemplate = () => {
        const jsonTemplate = jsonTemplate1

        const blob = new Blob([JSON.stringify(jsonTemplate, null, 2)], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'frm_questions_template.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        toast.success('FRM questions JSON template downloaded successfully');
    };

    if (!isOpen) return null;

    const totalQuestionsCount = localQuestions.length + selectedQuestions.length;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl h-[90vh] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">
                            Manage Questions for {sectionName}
                        </h2>
                        <p className="text-sm text-gray-600 mt-1">
                            {totalQuestionsCount} question(s) ready to add
                            {selectedQuestions.length > 0 && ` (${selectedQuestions.length} from bank)`}
                            {localQuestions.length > 0 && ` (${localQuestions.length} created)`}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                        <PiX size={24} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="border-b bg-gray-50">
                    <div className="flex">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setActiveTab('existing');
                            }}
                            className={`px-6 py-3 text-sm font-medium ${activeTab === 'existing'
                                ? 'text-[#00906D] border-b-2 border-[#00906D] bg-white'
                                : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <span className="flex items-center gap-2">
                                <PiListNumbers size={16} />
                                Question Bank
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setActiveTab('create');
                            }}
                            className={`px-6 py-3 text-sm font-medium ${activeTab === 'create'
                                ? 'text-[#00906D] border-b-2 border-[#00906D] bg-white'
                                : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <span className="flex items-center gap-2">
                                <PiPlus size={16} />
                                Create Questions
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setActiveTab('bulk');
                            }}
                            className={`px-6 py-3 text-sm font-medium ${activeTab === 'bulk'
                                ? 'text-[#00906D] border-b-2 border-[#00906D] bg-white'
                                : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <span className="flex items-center gap-2">
                                <PiUpload size={16} />
                                Bulk Import
                            </span>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-hidden flex">
                    {/* Main Content Area */}
                    <div className="flex-1 overflow-y-auto">
                        {/* Existing Questions Tab */}
                        {activeTab === 'existing' && (
                            <div className="p-6">
                                {/* Filters */}
                                <div className="mb-6 space-y-4">
                                    <div className="relative">
                                        <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="text"
                                            placeholder="Search questions..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        />
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        <select
                                            value={filterSubject}
                                            onChange={(e) => setFilterSubject(e.target.value)}
                                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        >
                                            <option value="">All Subjects</option>
                                            <option value="Mathematics">Mathematics</option>
                                            <option value="Science">Science</option>
                                            <option value="Physics">Physics</option>
                                            <option value="Chemistry">Chemistry</option>
                                            <option value="Biology">Biology</option>
                                        </select>

                                        <select
                                            value={filterDifficulty}
                                            onChange={(e) => setFilterDifficulty(e.target.value)}
                                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        >
                                            <option value="">All Difficulty</option>
                                            <option value="Easy">Easy</option>
                                            <option value="Medium">Medium</option>
                                            <option value="Hard">Hard</option>
                                            <option value="Expert">Expert</option>
                                        </select>

                                        <select
                                            value={filterType}
                                            onChange={(e) => setFilterType(e.target.value)}
                                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                        >
                                            <option value="">All Types</option>
                                            <option value="MCQ">MCQ</option>
                                            <option value="Multiple Select">Multiple Select</option>
                                            <option value="True/False">True/False</option>
                                            <option value="Numerical">Numerical</option>
                                            <option value="Fill in the Blank">Fill in the Blank</option>
                                            <option value="Subjective">Subjective</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Questions List */}
                                {isLoading ? (
                                    <div className="text-center py-8">
                                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00906D] mx-auto"></div>
                                        <p className="mt-4 text-gray-600">Loading questions...</p>
                                    </div>
                                ) : existingQuestions.length === 0 ? (
                                    <div className="text-center py-12 text-gray-500">
                                        <PiBookOpen size={48} className="mx-auto mb-4 opacity-50" />
                                        <p>No questions found in the question bank</p>
                                        <p className="text-sm mt-2">Try adjusting your filters or create new questions</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {existingQuestions.map((question) => (
                                            <QuestionCard
                                                key={question._id}
                                                question={question}
                                                isSelected={isQuestionSelected(question._id)}
                                                onToggle={toggleQuestionSelection}
                                                onPreview={(q) => {
                                                    setPreviewQuestion(q);
                                                    setShowQuestionPreview(true);
                                                }}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Create Questions Tab */}
                        {activeTab === 'create' && (
                            <div className="p-6">
                                {!isCreatingQuestion ? (
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <h3 className="text-lg font-medium text-gray-900">Created Questions</h3>
                                            <button
                                                type="button"
                                                onClick={() => setIsCreatingQuestion(true)}
                                                className="flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c]"
                                            >
                                                <PiPlus size={18} />
                                                Add New Question
                                            </button>
                                        </div>

                                        {localQuestions.length > 0 && (
                                            <div className="space-y-4">
                                                {/* Search and Filters */}
                                                <div className="flex gap-4">
                                                    <div className="flex-1 relative">
                                                        <PiMagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                                        <input
                                                            type="text"
                                                            placeholder="Search created questions..."
                                                            value={createdQuestionsSearch}
                                                            onChange={(e) => setCreatedQuestionsSearch(e.target.value)}
                                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                                        />
                                                    </div>
                                                    <select
                                                        value={createdQuestionsFilter.type}
                                                        onChange={(e) => setCreatedQuestionsFilter(prev => ({ ...prev, type: e.target.value }))}
                                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                                    >
                                                        <option value="">All Types</option>
                                                        <option value="MCQ">MCQ</option>
                                                        <option value="Multiple Select">Multiple Select</option>
                                                        <option value="True/False">True/False</option>
                                                        <option value="Numerical">Numerical</option>
                                                        <option value="Fill in the Blank">Fill in the Blank</option>
                                                        <option value="Subjective">Subjective</option>
                                                    </select>
                                                    <select
                                                        value={createdQuestionsFilter.difficulty}
                                                        onChange={(e) => setCreatedQuestionsFilter(prev => ({ ...prev, difficulty: e.target.value }))}
                                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent"
                                                    >
                                                        <option value="">All Difficulty</option>
                                                        <option value="Easy">Easy</option>
                                                        <option value="Medium">Medium</option>
                                                        <option value="Hard">Hard</option>
                                                        <option value="Expert">Expert</option>
                                                    </select>
                                                </div>

                                                {/* Questions Summary */}
                                                <div className="flex items-center justify-between text-sm text-gray-600 px-2">
                                                    <span>
                                                        Showing {getFilteredCreatedQuestions().length} of {localQuestions.length} questions
                                                    </span>
                                                    {localQuestions.length > 0 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                if (confirm('Are you sure you want to clear all created questions?')) {
                                                                    setLocalQuestions([]);
                                                                    toast.success('All created questions cleared');
                                                                }
                                                            }}
                                                            className="text-red-600 hover:text-red-700"
                                                        >
                                                            Clear All
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {localQuestions.length === 0 ? (
                                            <div className="text-center py-12 text-gray-500">
                                                <PiBookOpen size={48} className="mx-auto mb-4 opacity-50" />
                                                <p>No questions created yet</p>
                                                <p className="text-sm mt-2">Click &quot;Add New Question&quot; to start creating</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-3">
                                                {getFilteredCreatedQuestions().map((question, index) => {
                                                    // Find the original index for editing
                                                    const originalIndex = localQuestions.findIndex(q => q._id === question._id);

                                                    return (
                                                        <div key={question._id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                                                            <div className="flex justify-between items-start">
                                                                <div className="flex-1">
                                                                    <div className="flex items-center gap-2 mb-2">
                                                                        <PiWarning className="text-yellow-500" size={16} />
                                                                        <span className="text-xs text-yellow-600">Not saved to database yet</span>
                                                                    </div>
                                                                    <p className="font-medium text-gray-900 mb-2">
                                                                        {question.questionText.substring(0, 100)}
                                                                        {question.questionText.length > 100 && '...'}
                                                                    </p>
                                                                    <div className="flex items-center gap-4 text-sm text-gray-600">
                                                                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                                                                            {question.type}
                                                                        </span>
                                                                        <span>{question.difficulty}</span>
                                                                        <span>{question.marks} marks</span>
                                                                        {question.subject && <span>Subject: {question.subject}</span>}
                                                                    </div>
                                                                </div>
                                                                <div className="flex items-center gap-2 ml-4">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => editQuestion(originalIndex)}
                                                                        className="p-2 text-blue-600 hover:bg-blue-100 rounded"
                                                                        title="Edit Question"
                                                                    >
                                                                        <PiPencilSimple size={16} />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => duplicateQuestion(originalIndex)}
                                                                        className="p-2 text-green-600 hover:bg-green-100 rounded"
                                                                        title="Duplicate Question"
                                                                    >
                                                                        <PiCopy size={16} />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => deleteQuestion(originalIndex)}
                                                                        className="p-2 text-red-600 hover:bg-red-100 rounded"
                                                                        title="Delete Question"
                                                                    >
                                                                        <PiTrash size={16} />
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}

                                                {getFilteredCreatedQuestions().length === 0 && localQuestions.length > 0 && (
                                                    <div className="text-center py-8 text-gray-500">
                                                        <p>No questions match your filters</p>
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setCreatedQuestionsSearch('');
                                                                setCreatedQuestionsFilter({ type: '', difficulty: '' });
                                                            }}
                                                            className="text-[#00906D] hover:underline mt-2"
                                                        >
                                                            Clear filters
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <QuestionCreateForm
                                        onSubmit={handleCreateQuestion}
                                        onCancel={resetQuestionForm}
                                        questionType="MCQ"
                                        isEditing={editingQuestionIndex !== null}
                                        editingQuestion={editingQuestionIndex !== null ? localQuestions[editingQuestionIndex] : null}
                                    />
                                )}
                            </div>
                        )}

                        {/* Bulk Import Tab */}
                        {activeTab === 'bulk' && (
                            <div className="p-6">
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900 mb-4">Bulk Import Questions</h3>
                                        <p className="text-sm text-gray-600 mb-6">
                                            Import multiple questions at once using CSV or JSON format
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#00906D] transition-colors">
                                            <PiFileCsv size={48} className="mx-auto mb-4 text-gray-400" />
                                            <h4 className="font-medium text-gray-900 mb-2">CSV Import</h4>
                                            <p className="text-sm text-gray-600 mb-4">
                                                Upload a CSV file with your questions
                                            </p>
                                            <input
                                                type="file"
                                                accept=".csv"
                                                onChange={handleBulkImport}
                                                className="hidden"
                                                id="csv-upload"
                                            />
                                            <label
                                                htmlFor="csv-upload"
                                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] cursor-pointer"
                                            >
                                                <PiUpload size={16} />
                                                Upload CSV
                                            </label>
                                        </div>

                                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#00906D] transition-colors">
                                            <PiFileText size={48} className="mx-auto mb-4 text-gray-400" />
                                            <h4 className="font-medium text-gray-900 mb-2">JSON Import</h4>
                                            <p className="text-sm text-gray-600 mb-4">
                                                Upload a JSON file with question data
                                            </p>
                                            <input
                                                type="file"
                                                accept=".json"
                                                onChange={handleBulkImport}
                                                className="hidden"
                                                id="json-upload"
                                            />
                                            <label
                                                htmlFor="json-upload"
                                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] cursor-pointer"
                                            >
                                                <PiUpload size={16} />
                                                Upload JSON
                                            </label>
                                        </div>
                                    </div>

                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                        <div className="flex items-start gap-3">
                                            <PiDownload className="text-blue-600 mt-0.5" size={20} />
                                            <div className="flex-1">
                                                <h4 className="font-medium text-blue-900 mb-2">Need a template?</h4>
                                                <p className="text-sm text-blue-800 mb-3">
                                                    Download our CSV or JSON template to see the required format
                                                </p>
                                                <div className="flex gap-3">
                                                    <button
                                                        type="button"
                                                        onClick={downloadTemplate}
                                                        className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                                                    >
                                                        <PiDownload size={14} />
                                                        Download CSV Template
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={downloadJSONTemplate}
                                                        className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                                                    >
                                                        <PiDownload size={14} />
                                                        Download JSON Template
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                        <h4 className="font-medium text-yellow-900 mb-2">CSV Format Guidelines</h4>
                                        <ul className="text-sm text-yellow-800 space-y-1">
                                            <li>• MCQ questions need option text and isCorrect (true/false) for each option</li>
                                            <li>• Tags should be separated by semicolons (;)</li>
                                            <li>• Leave empty cells for unused fields based on question type</li>
                                            <li>• Use quotes around text containing commas</li>
                                            <li>• For Multiple Select questions, multiple options can be marked as correct</li>
                                        </ul>
                                    </div>

                                    {localQuestions.length > 0 && (
                                        <div>
                                            <h4 className="font-medium text-gray-900 mb-3">Imported Questions ({localQuestions.length})</h4>
                                            <div className="space-y-2 max-h-64 overflow-y-auto">
                                                {localQuestions.map((question, index) => (
                                                    <div key={question._id} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                                        <span className="text-sm text-gray-900">
                                                            Q{index + 1}. {question.questionText.substring(0, 80)}...
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => deleteQuestion(index)}
                                                            className="text-red-600 hover:text-red-800"
                                                        >
                                                            <PiTrash size={16} />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}

                <div className="p-6 border-t bg-gray-50">
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                            {totalQuestionsCount} question(s) ready to add to {sectionName}
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleAddQuestions}
                                disabled={totalQuestionsCount === 0}
                                className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Add {totalQuestionsCount} Question(s) to Section
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuestionBankModal;