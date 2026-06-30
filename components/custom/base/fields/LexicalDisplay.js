// components/custom/base/fields/LexicalDisplay.js
'use client';

import React, { useEffect, useMemo } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getRoot, $createParagraphNode } from "lexical";

// Import necessary nodes that your content might use
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { TableCellNode, TableNode, TableRowNode } from '@lexical/table';
import { ListItemNode, ListNode } from '@lexical/list';
import { CodeHighlightNode, CodeNode } from '@lexical/code';
import { AutoLinkNode, LinkNode } from '@lexical/link';
import { HorizontalRuleNode } from '@lexical/react/LexicalHorizontalRuleNode';
// Custom nodes
import { ImageNode } from './nodes/ImageNode';
import { YouTubeNode } from './nodes/YouTubeNode';
import { FormulaNode } from './nodes/FormulaNode';

const theme = {
    paragraph: 'mb-2 text-base text-gray-900 relative',
    quote: 'ml-0 border-l-4 border-gray-300 pl-4 italic text-gray-700 my-2',
    heading: {
        h1: 'text-3xl font-bold my-4 text-gray-900',
        h2: 'text-2xl font-semibold my-3 text-gray-900',
        h3: 'text-xl font-semibold my-2 text-gray-900',
    },
    list: {
        nested: { listitem: 'ml-6 list-item' },
        ol: 'list-decimal ml-6 my-2 text-gray-900 pl-4',
        ul: 'list-disc ml-6 my-2 text-gray-900 pl-4',
        listitem: 'mb-1',
    },
    link: 'text-blue-600 hover:underline cursor-pointer',
    text: {
        bold: 'font-bold',
        italic: 'italic',
        underline: 'underline',
        strikethrough: 'line-through',
        code: 'bg-gray-200 text-sm font-mono px-1 py-0.5 rounded text-gray-800',
    },
    code: 'bg-gray-100 block text-sm font-mono p-3 my-2 rounded overflow-x-auto border border-gray-300 whitespace-pre',
    table: 'w-full my-4 border-collapse border border-gray-300',
    tableCell: 'border border-gray-300 p-2 align-top min-w-[50px]',
    tableCellHeader: 'bg-gray-100 font-semibold border border-gray-300 p-2 align-top',
    tableRow: 'border border-gray-300',
    image: 'block my-4 max-w-full h-auto rounded-md shadow-sm',
    youtube: 'my-4 relative aspect-video max-w-full h-auto rounded-md overflow-hidden shadow-sm',
    horizontalRule: 'my-4 border-t border-gray-300',
    formula: 'inline-block', // Added formula theme
};

const emptyLexicalJsonStringForDisplay = '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';

// Plugin to Load State into a Read-Only Editor
function InitialStatePlugin({ contentJsonString }) {
    const [editor] = useLexicalComposerContext();

    useEffect(() => {
        if (!editor) return;

        let jsonToParse = contentJsonString;

        // Ensure we have a valid string to parse, default to empty if not
        if (!jsonToParse || typeof jsonToParse !== 'string' || jsonToParse.trim() === "" || jsonToParse.trim() === '""') {
            jsonToParse = emptyLexicalJsonStringForDisplay;
        }

        try {
            const editorState = editor.parseEditorState(jsonToParse);
            editor.setEditorState(editorState);
        } catch (error) {
            console.error("LexicalDisplay: Error parsing content JSON:", error, "\nContent was:", jsonToParse);
            // Fallback to a simple error message in the editor
            editor.update(() => {
                const root = $getRoot();
                root.clear();
                const paragraph = $createParagraphNode();
                paragraph.append(editor.createTextNode('Error: Could not load content.'));
                root.append(paragraph);
            });
        }
    }, [editor, contentJsonString]);

    return null;
}

const LexicalDisplay = ({ contentJsonString }) => {
    // Memoize initialConfig to prevent re-creation on every render
    const initialConfig = useMemo(() => ({
        editable: false, // Crucial for a display-only component
        namespace: `LexicalDisplay-${Math.random()}`, // Unique namespace
        theme,
        onError(error) {
            console.error("LexicalDisplay Error:", error);
        },
        nodes: [
            HeadingNode, 
            QuoteNode, 
            CodeNode, 
            CodeHighlightNode,
            TableNode, 
            TableCellNode, 
            TableRowNode,
            ListNode, 
            ListItemNode,
            LinkNode, 
            AutoLinkNode,
            ImageNode,
            YouTubeNode,
            HorizontalRuleNode,
            FormulaNode, // Added Formula node for display
        ],
    }), []);

    // Keying the LexicalComposer with contentJsonString will force a re-mount
    // if the content string changes, ensuring the InitialStatePlugin runs with the new content.
    return (
        <LexicalComposer initialConfig={initialConfig} key={contentJsonString}>
            <div className="relative">
                <RichTextPlugin
                    contentEditable={<ContentEditable className="outline-none is-display-mode" aria-readonly="true" />}
                    placeholder={null} // No placeholder for display mode
                    ErrorBoundary={LexicalErrorBoundary}
                />
                <InitialStatePlugin contentJsonString={contentJsonString} />
            </div>
        </LexicalComposer>
    );
};

export default LexicalDisplay;