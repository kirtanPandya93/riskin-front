import Question from '@/components/custom/base/question/question';
import React from 'react'
import QuestionForm from './questionForm';

const TestContent = () => {

    const quizQuestions = [
        {
            text: '1. What is the capital of France?',
            options: ['Paris', 'London', 'Berlin', 'Rome'],
            type: 'single',
        },
        {
            text: '2. What is Javascript?',
            options: ['Option One', 'Option Two', 'Option Three', 'Option Four'],
            type: 'single',
        },
        {
            text: '3. Which of the following are front end frameworks?',
            options: ['React', 'Vue', 'Angular', 'Node.js'],
            type: 'multiple',
        },
        {
            text: '3. NextJs is a Framework?',
            type: 'trueFalse',
        },
        {
            text: '4. Fill in the Blanks',
            type: 'fillInTheBlanks',
            segments: [
                { text: 'Next.js is a popular' },
                { blank: true },
                { text: 'framework built on top of' },
                { blank: true },
                { text: '.It enables developers to create' },
                { blank: true },
                { text: 'applications with features such as' },
                { blank: true },
                { text: 'rendering and' },
                { blank: true },
                { text: 'generation .' },
            ],
        },

        {
            text: '5. What are the key features of Next.js ?',
            type: 'descriptive',
            maxLength: 500,
        },
    ];
    
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Quiz</h1>
            <QuestionForm questions={quizQuestions} />
        </div>
    );
}

export default TestContent;