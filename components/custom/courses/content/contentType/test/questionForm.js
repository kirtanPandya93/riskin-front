import Question from '@/components/custom/base/question/question';
import React, { useCallback } from 'react';

const QuestionForm = ({ questions }) => {
    const [answers, setAnswers] = React.useState({});

    const handleAnswerChange =
        (questionIndex, optionIndex, isMultipleChoice) => {
            const newAnswers = { ...answers };

            if (isMultipleChoice) {
                if (!newAnswers[questionIndex]) {
                    newAnswers[questionIndex] = [];
                }

                if (newAnswers[questionIndex].includes(optionIndex)) {
                    newAnswers[questionIndex] = newAnswers[questionIndex].filter(
                        (item) => item !== optionIndex
                    );
                } else {
                    newAnswers[questionIndex].push(optionIndex);
                }
            } else {
                newAnswers[questionIndex] = optionIndex;
            }
            setAnswers(newAnswers)
        };

    const handleSubmit = (event) => {
        event.preventDefault();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {questions.map((question, questionIndex) => (
                <Question
                    key={questionIndex}
                    question={question}
                    questionIndex={questionIndex}
                    onAnswerChange={handleAnswerChange}
                    selectedAnswers={answers[questionIndex]}
                />
            ))}
            <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Submit
            </button>
        </form>
    );
};

export default QuestionForm;