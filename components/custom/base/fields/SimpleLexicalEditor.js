'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';

// Import nodes
import { HeadingNode } from '@lexical/rich-text';
import { CodeNode } from '@lexical/code';
import { LinkNode } from '@lexical/link';
import { FormulaNode, INSERT_FORMULA_COMMAND } from './nodes/FormulaNode';

import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin';
import { FormulaPlugin } from './plugins/FormulaPlugin';

import {
    $getSelection, $isRangeSelection, COMMAND_PRIORITY_LOW,
    FORMAT_TEXT_COMMAND, INSERT_PARAGRAPH_COMMAND
} from 'lexical';
import { mergeRegister } from '@lexical/utils';
import { validateUrl } from './plugins/LinkPluginHelper';

import { FaBold, FaItalic, FaUnderline } from 'react-icons/fa';
import { PiFunction } from 'react-icons/pi';

const theme = {
    paragraph: 'mb-1 text-sm text-gray-900',
    text: {
        bold: 'font-bold',
        italic: 'italic',
        underline: 'underline',
        code: 'bg-gray-200 text-sm font-mono px-1 py-0.5 rounded text-gray-800',
    },
    link: 'text-blue-600 hover:underline cursor-pointer',
    formula: 'inline-block',
};

function Placeholder({ text = "Enter option text..." }) {
    return (
        <div className="absolute top-2 left-3 text-gray-400 pointer-events-none select-none text-sm">
            {text}
        </div>
    );
}

// Simple Toolbar for Options
function SimpleToolbarPlugin() {
    const [editor] = useLexicalComposerContext();
    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);
    const [isUnderline, setIsUnderline] = useState(false);

    const updateToolbar = useCallback(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
            setIsBold(selection.hasFormat('bold'));
            setIsItalic(selection.hasFormat('italic'));
            setIsUnderline(selection.hasFormat('underline'));
        }
    }, []);

    useEffect(() => {
        return mergeRegister(
            editor.registerUpdateListener(({ editorState }) => {
                editorState.read(() => {
                    updateToolbar();
                });
            }),
        );
    }, [editor, updateToolbar]);

    const insertFormula = useCallback(() => {
        editor.dispatchCommand(INSERT_FORMULA_COMMAND, undefined);
    }, [editor]);

    const buttonClass = "p-1.5 rounded hover:bg-gray-200 disabled:opacity-50";
    const activeClass = "bg-gray-300";

    return (
        <div className="bg-gray-50 px-2 py-1 rounded-t-md flex items-center gap-1 border-b border-gray-300">
            <button
                type="button"
                onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold')}
                className={`${buttonClass} ${isBold ? activeClass : ''}`}
                aria-label="Bold"
            >
                <FaBold size={14} />
            </button>
            <button
                type="button"
                onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic')}
                className={`${buttonClass} ${isItalic ? activeClass : ''}`}
                aria-label="Italic"
            >
                <FaItalic size={14} />
            </button>
            <button
                type="button"
                onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline')}
                className={`${buttonClass} ${isUnderline ? activeClass : ''}`}
                aria-label="Underline"
            >
                <FaUnderline size={14} />
            </button>
            <span className="w-[1px] h-4 bg-gray-300 mx-1"></span>
            <button
                type="button"
                onClick={insertFormula}
                className={buttonClass}
                aria-label="Insert Formula"
                title="Insert Formula"
            >
                <PiFunction size={16} />
            </button>
        </div>
    );
}

export const emptySimpleLexicalJsonString = '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';

// Editor State Synchronizer
const SimpleEditorInstanceSynchronizer = ({ externalEditorStateString }) => {
    const [editor] = useLexicalComposerContext();
    const hasInitialized = React.useRef(false);

    useEffect(() => {
        if (!editor) return;

        let targetStateString = emptySimpleLexicalJsonString;
        
        if (externalEditorStateString && typeof externalEditorStateString === 'string' && externalEditorStateString.trim() !== '') {
            try {
                JSON.parse(externalEditorStateString);
                targetStateString = externalEditorStateString;
            } catch (e) {
                console.warn("SimpleEditorInstanceSynchronizer: Invalid JSON, using default.", e);
            }
        }

        if (!hasInitialized.current) {
            try {
                const newEditorState = editor.parseEditorState(targetStateString);
                editor.setEditorState(newEditorState);
                hasInitialized.current = true;
            } catch (e) {
                console.error("SimpleEditorInstanceSynchronizer: Error setting initial state:", e);
                const fallbackState = editor.parseEditorState(emptySimpleLexicalJsonString);
                editor.setEditorState(fallbackState);
            }
        }
    }, [editor, externalEditorStateString]);

    return null;
};

const SimpleLexicalEditor = ({ value, onChange, placeholder, fieldStateError }) => {
    const editorKey = useMemo(() => {
        return value ? `simple-editor-${value.substring(0, 30)}` : 'simple-editor-empty';
    }, [value]);

    const initialConfig = useMemo(() => ({
        namespace: 'SimpleLexicalEditor',
        theme,
        onError(error) { console.error("Simple Lexical Error:", error); },
        nodes: [
            HeadingNode,
            CodeNode,
            LinkNode,
            FormulaNode,
        ],
        editable: true,
    }), []);

    const handleOnChange = useCallback((editorState) => {
        const editorStateJSONString = JSON.stringify(editorState.toJSON());
        if (onChange) {
            onChange(editorStateJSONString);
        }
    }, [onChange]);

    const editorErrorClass = fieldStateError ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300 focus-within:border-[#00906D] focus-within:ring-1 focus-within:ring-[#00906D]';

    return (
        <LexicalComposer initialConfig={initialConfig} key={editorKey}>
            <div className={`relative bg-white rounded-md border shadow-sm ${editorErrorClass}`}>
                <SimpleToolbarPlugin />
                <SimpleEditorInstanceSynchronizer externalEditorStateString={value} />
                <div className="relative p-3 rounded-b-md min-h-[60px] focus:outline-none text-sm">
                    <RichTextPlugin
                        contentEditable={<ContentEditable className="outline-none resize-none min-h-[inherit]" />}
                        placeholder={<Placeholder text={placeholder || "Enter option text..."} />}
                        ErrorBoundary={LexicalErrorBoundary}
                    />
                    <HistoryPlugin />
                    <OnChangePlugin onChange={handleOnChange} ignoreSelectionChange={true} />
                    <LinkPlugin validateUrl={validateUrl} />
                    <FormulaPlugin />
                </div>
            </div>
        </LexicalComposer>
    );
};

export default SimpleLexicalEditor;