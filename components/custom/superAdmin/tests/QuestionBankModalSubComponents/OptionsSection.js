import React from 'react';
import { useFormContext } from 'react-hook-form';
import SimpleLexicalEditor from "@/components/custom/base/fields/SimpleLexicalEditor";
import { PiTrash } from "react-icons/pi";

export const OptionsSection = ({ questionType, addOption, removeOption, setCorrectOption }) => {
    const { register, watch, setValue, getValues } = useFormContext();
    const options = watch('options') || [];

    return (
        <div>
            <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                    Answer Options {questionType === 'Multiple Select' && '(Multiple answers allowed)'}
                </label>
                <button
                    type="button"
                    onClick={addOption}
                    className="text-sm text-[#00906D] hover:text-[#007a5c] font-medium"
                >
                    + Add Option
                </button>
            </div>
            <div className="space-y-3">
                {options.map((option, index) => (
                    <div key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium mt-2">
                            {String.fromCharCode(65 + index)}
                        </span>
                        <div className="flex-1">
                            <SimpleLexicalEditor
                                value={option.textHtml || ''}
                                onChange={(value) => {
                                    const currentOptions = getValues('options');
                                    currentOptions[index].textHtml = value;
                                    // Extract plain text for backward compatibility
                                    try {
                                        const editorState = JSON.parse(value);
                                        let plainText = '';
                                        const extractText = (node) => {
                                            if (node.type === 'text') {
                                                plainText += node.text;
                                            } else if (node.type === 'linebreak') {
                                                plainText += ' ';
                                            } else if (node.type === 'formula') {
                                                plainText += `[Formula: ${node.formula || 'math'}]`;
                                            }
                                            if (node.children) {
                                                node.children.forEach(extractText);
                                            }
                                        };
                                        if (editorState.root?.children) {
                                            editorState.root.children.forEach(extractText);
                                        }
                                        currentOptions[index].text = plainText.trim();
                                    } catch (e) {
                                        currentOptions[index].text = 'Option ' + String.fromCharCode(65 + index);
                                    }
                                    setValue('options', currentOptions);
                                }}
                                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                            />
                            {/* Hidden input for plain text */}
                            <input
                                type="hidden"
                                {...register(`options.${index}.text`)}
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => setCorrectOption(index)}
                            className={`px-3 py-2 text-xs rounded mt-2 ${option.isCorrect
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            {option.isCorrect ? 'Correct' : 'Mark Correct'}
                        </button>
                        {options.length > 2 && (
                            <button
                                type="button"
                                onClick={() => removeOption(index)}
                                className="p-2 text-red-600 hover:text-red-800 mt-2"
                            >
                                <PiTrash size={16} />
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};