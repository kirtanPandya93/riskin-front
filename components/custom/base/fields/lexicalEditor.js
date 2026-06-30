'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';

// Import nodes and plugins
import { HeadingNode, QuoteNode, $isHeadingNode } from '@lexical/rich-text';
import { TableCellNode, TableNode, TableRowNode, $insertTableNode, INSERT_TABLE_COMMAND } from '@lexical/table';
import { ListItemNode, ListNode, $isListNode } from '@lexical/list';
import { CodeHighlightNode, CodeNode, $isCodeNode, $createCodeNode } from '@lexical/code';
import { AutoLinkNode, LinkNode, TOGGLE_LINK_COMMAND, $isLinkNode } from '@lexical/link';
import { $createImageNode, ImageNode, INSERT_IMAGE_COMMAND } from './nodes/ImageNode';
import { $createYouTubeNode, YouTubeNode, INSERT_YOUTUBE_COMMAND } from './nodes/YouTubeNode';
import { FormulaNode, INSERT_FORMULA_COMMAND } from './nodes/FormulaNode';

import { LinkPlugin } from '@lexical/react/LexicalLinkPlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import { TabIndentationPlugin } from '@lexical/react/LexicalTabIndentationPlugin';
import { TablePlugin } from '@lexical/react/LexicalTablePlugin';
import { HorizontalRulePlugin } from '@lexical/react/LexicalHorizontalRulePlugin';
import { HorizontalRuleNode } from '@lexical/react/LexicalHorizontalRuleNode';
import { CodeHighlightPlugin } from './plugins/CodeHighlightPlugin';
import { ImagePlugin } from './plugins/ImagePlugin';
import { YouTubePlugin } from './plugins/YouTubePlugin';
import { FormulaPlugin } from './plugins/FormulaPlugin';

import {
    $getSelection, $isRangeSelection, $createParagraphNode, $getRoot,
    COMMAND_PRIORITY_CRITICAL, COMMAND_PRIORITY_LOW, SELECTION_CHANGE_COMMAND,
    FORMAT_TEXT_COMMAND, FORMAT_ELEMENT_COMMAND, INDENT_CONTENT_COMMAND, OUTDENT_CONTENT_COMMAND,
} from 'lexical';
import { $createHeadingNode, $createQuoteNode } from '@lexical/rich-text';
import { $createListNode } from '@lexical/list';
import { mergeRegister } from '@lexical/utils';
import { validateUrl } from './plugins/LinkPluginHelper';

import {
    FaBold, FaItalic, FaUnderline, FaStrikethrough, FaCode, FaLink, FaListUl, FaListOl, FaQuoteLeft, FaImage, FaTable, FaYoutube,
    FaAlignLeft, FaAlignCenter, FaAlignRight, FaAlignJustify, FaRulerHorizontal, FaIndent, FaOutdent
} from 'react-icons/fa';
import { BsCodeSlash, BsTypeH1, BsTypeH2, BsTypeH3, BsTextParagraph } from "react-icons/bs";
import { PiFunction, PiMathOperations } from 'react-icons/pi';
import { $setBlocksType } from '@lexical/selection';
import { $getNearestNodeOfType } from '@lexical/utils';
import { IoMdAdd } from 'react-icons/io';
import { INSERT_HORIZONTAL_RULE_COMMAND } from '@lexical/react/LexicalHorizontalRuleNode';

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
    table: 'w-full my-2 border-collapse border border-gray-300',
    tableCell: 'border border-gray-300 p-2 align-top',
    tableCellHeader: 'bg-gray-100 font-semibold border border-gray-300 p-2 align-top',
    tableRow: '',
    horizontalRule: 'my-4 border-t border-gray-300',
    image: 'block my-4 max-w-full h-auto',
    youtube: 'my-4 relative aspect-video max-w-full h-auto',
    formula: 'inline-block', // Added formula theme
};

function Placeholder({ text = "Enter content..." }) {
    return (
        <div className="absolute top-4 left-4 text-gray-400 pointer-events-none select-none">
            {text}
        </div>
    );
}

// Dropdown component
const Dropdown = ({ buttonIcon, buttonLabel, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        if (isOpen) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    return (
        <div className="relative" ref={dropdownRef}>
            <button type="button" className="p-2 rounded hover:bg-gray-200 flex items-center gap-1" onClick={() => setIsOpen(!isOpen)}>
                {buttonIcon} 
                {buttonLabel && <span className="text-sm">{buttonLabel}</span>} <span className='text-xs'>▼</span>
            </button>
            {isOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-20">
                    {React.Children.map(children, child =>
                        React.isValidElement(child)
                            ? React.cloneElement(child, { closeDropdown: () => setIsOpen(false) })
                            : child
                    )}
                </div>
            )}
        </div>
    );
};

// ToolbarPlugin with Formula button
function ToolbarPlugin() {
    const [editor] = useLexicalComposerContext();
    const [blockType, setBlockType] = useState('paragraph');
    const [selectedElementKey, setSelectedElementKey] = useState(null);
    const [isLink, setIsLink] = useState(false);
    const [elementFormat, setElementFormat] = useState('left');
    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);
    const [isUnderline, setIsUnderline] = useState(false);
    const [isStrikethrough, setIsStrikethrough] = useState(false);
    const [isCode, setIsCode] = useState(false);

    const blockTypeToBlockName = useMemo(() => ({
        h1: 'Heading 1', h2: 'Heading 2', h3: 'Heading 3',
        ul: 'Bulleted List', ol: 'Numbered List',
        paragraph: 'Paragraph', quote: 'Quote', code: 'Code Block',
    }), []);

    const updateToolbar = useCallback(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
            const anchorNode = selection.anchor.getNode();
            const element = anchorNode.getKey() === 'root' ? anchorNode : anchorNode.getTopLevelElementOrThrow();
            const elementKey = element.getKey();
            const elementDOM = editor.getElementByKey(elementKey);

            setIsBold(selection.hasFormat('bold'));
            setIsItalic(selection.hasFormat('italic'));
            setIsUnderline(selection.hasFormat('underline'));
            setIsStrikethrough(selection.hasFormat('strikethrough'));
            setIsCode(selection.hasFormat('code'));

            const rawLinkNodes = selection.getNodes().filter(
                (node) => $isLinkNode(node)
            );
            const linkNodes = rawLinkNodes.filter(
                (node) => node.getType() === 'link'
            );
            setIsLink(linkNodes.length > 0);

            if (elementDOM !== null) {
                setSelectedElementKey(elementKey);
                if ($isListNode(element)) {
                    const parentList = $getNearestNodeOfType(anchorNode, ListNode);
                    const type = parentList ? parentList.getListType() : element.getListType();
                    setBlockType(type);
                } else {
                    let type = $isHeadingNode(element) ? element.getTag() : element.getType();
                    if ($isCodeNode(element)) {
                        type = 'code';
                    }
                    if (type in blockTypeToBlockName) {
                        setBlockType(type);
                    } else {
                        setBlockType('paragraph');
                    }
                }
                setElementFormat(element.getFormatType() || 'left');
            }
        }
    }, [editor, blockTypeToBlockName]);

    useEffect(() => {
        return mergeRegister(
            editor.registerUpdateListener(({ editorState }) => {
                editorState.read(() => {
                    updateToolbar();
                });
            }),
            editor.registerCommand(
                SELECTION_CHANGE_COMMAND,
                (_payload, _newEditor) => {
                    updateToolbar();
                    return false;
                },
                COMMAND_PRIORITY_CRITICAL
            )
        );
    }, [editor, updateToolbar]);

    const formatBlock = (type) => {
        if (blockType !== type) {
            editor.update(() => {
                const selection = $getSelection();
                if ($isRangeSelection(selection)) {
                    switch (type) {
                        case 'h1':
                        case 'h2':
                        case 'h3':
                            $setBlocksType(selection, () => $createHeadingNode(type));
                            break;
                        case 'ul':
                        case 'ol':
                            $setBlocksType(selection, () => $createListNode(type));
                            break;
                        case 'quote':
                            $setBlocksType(selection, () => $createQuoteNode());
                            break;
                        case 'code':
                            $setBlocksType(selection, () => $createCodeNode());
                            break;
                        default:
                            $setBlocksType(selection, () => $createParagraphNode());
                            break;
                    }
                }
            });
        }
    };

    const formatElement = (format) => {
        editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, format);
    };

    const insertTable = () => {
        editor.dispatchCommand(INSERT_TABLE_COMMAND, { columns: '3', rows: '3' });
    };

    const insertHorizontalRule = () => {
        editor.dispatchCommand(INSERT_HORIZONTAL_RULE_COMMAND, undefined);
    };

    const insertImage = useCallback(() => {
        const src = prompt('Enter Image URL');
        if (src) {
            editor.dispatchCommand(INSERT_IMAGE_COMMAND, { src, altText: 'User uploaded image' });
        }
    }, [editor]);

    const insertYouTube = useCallback(() => {
        const url = prompt('Enter YouTube Video URL');
        if (url) {
            const videoIdMatch = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11}).*/);
            if (videoIdMatch && videoIdMatch[1]) {
                editor.dispatchCommand(INSERT_YOUTUBE_COMMAND, videoIdMatch[1]);
            } else {
                alert('Invalid YouTube URL');
            }
        }
    }, [editor]);

    const insertLink = useCallback(() => {
        if (!isLink) {
            const url = prompt('Enter the URL');
            if (url) {
                editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
            }
        } else {
            editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
        }
    }, [editor, isLink]);

    const insertFormula = useCallback(() => {
        editor.dispatchCommand(INSERT_FORMULA_COMMAND, undefined);
    }, [editor]);

    const buttonBaseClass = "p-2 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center";
    const buttonActiveClass = "bg-gray-300";
    const iconSize = 18;

    return (
        <div className="bg-gray-50 p-1 rounded-t-md flex flex-wrap items-center gap-0.5 sticky top-0 z-10 border-b border-gray-300">
            <select className="p-1 border-0 rounded bg-transparent text-sm mr-1 h-8 focus:outline-none hover:bg-gray-200" value={blockType} onChange={(e) => formatBlock(e.target.value)}>
                <option value="paragraph">Paragraph</option>
                <option value="h1">Heading 1</option>
                <option value="h2">Heading 2</option>
                <option value="h3">Heading 3</option>
                <option value="ul">Bullet List</option>
                <option value="ol">Numbered List</option>
                <option value="quote">Quote</option>
                <option value="code">Code Block</option>
            </select>

            <span className="w-[1px] h-5 bg-gray-300 mx-1"></span>

            <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold')} className={`${buttonBaseClass} ${isBold ? buttonActiveClass : ''}`} aria-label="Bold"><FaBold size={iconSize * 0.8} /></button>
            <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic')} className={`${buttonBaseClass} ${isItalic ? buttonActiveClass : ''}`} aria-label="Italic"><FaItalic size={iconSize * 0.8} /></button>
            <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline')} className={`${buttonBaseClass} ${isUnderline ? buttonActiveClass : ''}`} aria-label="Underline"><FaUnderline size={iconSize * 0.8} /></button>
            <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough')} className={`${buttonBaseClass} ${isStrikethrough ? buttonActiveClass : ''}`} aria-label="Strikethrough"><FaStrikethrough size={iconSize * 0.8} /></button>
            <button type="button" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'code')} className={`${buttonBaseClass} ${isCode ? buttonActiveClass : ''}`} aria-label="Inline Code"><FaCode size={iconSize * 0.8} /></button>
            <button type="button" onClick={insertLink} className={`${buttonBaseClass} ${isLink ? buttonActiveClass : ''}`} aria-label="Link"><FaLink size={iconSize * 0.8} /></button>

            <span className="w-[1px] h-5 bg-gray-300 mx-1"></span>

            <button type="button" onClick={() => formatElement('left')} className={`${buttonBaseClass} ${elementFormat === 'left' ? buttonActiveClass : ''}`} aria-label="Align Left"><FaAlignLeft size={iconSize} /></button>
            <button type="button" onClick={() => formatElement('center')} className={`${buttonBaseClass} ${elementFormat === 'center' ? buttonActiveClass : ''}`} aria-label="Align Center"><FaAlignCenter size={iconSize} /></button>
            <button type="button" onClick={() => formatElement('right')} className={`${buttonBaseClass} ${elementFormat === 'right' ? buttonActiveClass : ''}`} aria-label="Align Right"><FaAlignRight size={iconSize} /></button>
            <button type="button" onClick={() => formatElement('justify')} className={`${buttonBaseClass} ${elementFormat === 'justify' ? buttonActiveClass : ''}`} aria-label="Align Justify"><FaAlignJustify size={iconSize} /></button>

            <span className="w-[1px] h-5 bg-gray-300 mx-1"></span>

            <button type="button" onClick={insertFormula} className={buttonBaseClass} aria-label="Insert Formula" title="Insert Formula">
                <PiFunction size={iconSize} />
            </button>

            <Dropdown buttonLabel="Insert" buttonIcon={<IoMdAdd />}>
                <button type="button" onClick={(e) => { insertHorizontalRule(); e.currentTarget.closest('div[role="menu"]')?.blur(); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Horizontal Rule</button>
                <button type="button" onClick={(e) => { insertTable(); e.currentTarget.closest('div[role="menu"]')?.blur(); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Table</button>
                <button type="button" onClick={(e) => { insertImage(); e.currentTarget.closest('div[role="menu"]')?.blur(); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Image (Placeholder)</button>
                <button type="button" onClick={(e) => { insertYouTube(); e.currentTarget.closest('div[role="menu"]')?.blur(); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">YouTube (Placeholder)</button>
            </Dropdown>
        </div>
    );
}

export const emptyLexicalJsonStringForEditor = '{"root":{"children":[{"children":[],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';

// EditorInstanceSynchronizer remains the same
const EditorInstanceSynchronizer = ({ externalEditorStateString }) => {
    const [editor] = useLexicalComposerContext();
    const hasInitialized = useRef(false);

    useEffect(() => {
        if (!editor) return;

        let targetStateString = emptyLexicalJsonStringForEditor;
        
        if (externalEditorStateString && typeof externalEditorStateString === 'string' && externalEditorStateString.trim() !== '') {
            try {
                JSON.parse(externalEditorStateString);
                targetStateString = externalEditorStateString;
            } catch (e) {
                console.warn("EditorInstanceSynchronizer: Invalid JSON, using default.", e);
            }
        }

        if (!hasInitialized.current) {
            try {
                const newEditorState = editor.parseEditorState(targetStateString);
                editor.setEditorState(newEditorState);
                hasInitialized.current = true;
            } catch (e) {
                console.error("EditorInstanceSynchronizer: Error setting initial state:", e);
                const fallbackState = editor.parseEditorState(emptyLexicalJsonStringForEditor);
                editor.setEditorState(fallbackState);
            }
        }
    }, [editor, externalEditorStateString]);

    return null;
};

const LexicalEditor = ({ value, onChange, placeholder, fieldStateError, isForQuestions = false }) => {
    const editorKey = useMemo(() => {
        return value ? `editor-${value.substring(0, 50)}` : 'editor-empty';
    }, [value]);

    const initialConfig = useMemo(() => ({
        namespace: 'LexicalEditor',
        theme,
        onError(error) { console.error("Lexical Error:", error); },
        nodes: [
            HeadingNode, QuoteNode, CodeNode, CodeHighlightNode,
            TableNode, TableCellNode, TableRowNode,
            ListNode, ListItemNode,
            LinkNode, AutoLinkNode,
            ImageNode, YouTubeNode,
            HorizontalRuleNode,
            FormulaNode, // Added Formula node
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

    // For questions, we might want a simpler editor
    const minHeight = isForQuestions ? 'min-h-[150px]' : 'min-h-[300px]';

    return (
        <LexicalComposer initialConfig={initialConfig} key={editorKey}>
            <div className={`relative bg-white rounded-md border shadow-sm ${editorErrorClass}`}>
                <ToolbarPlugin />
                <EditorInstanceSynchronizer externalEditorStateString={value} />
                <div className={`relative p-4 rounded-b-md ${minHeight} focus:outline-none text-sm prose prose-sm max-w-none editor-shell`}>
                    <RichTextPlugin
                        contentEditable={<ContentEditable className="outline-none resize-none min-h-[inherit] editor-input" />}
                        placeholder={<Placeholder text={placeholder || "Enter content..."} />}
                        ErrorBoundary={LexicalErrorBoundary}
                    />
                    <HistoryPlugin />
                    <OnChangePlugin onChange={handleOnChange} ignoreSelectionChange={true} />
                    <ListPlugin />
                    <LinkPlugin validateUrl={validateUrl} />
                    <TabIndentationPlugin />
                    <TablePlugin />
                    <HorizontalRulePlugin />
                    <MarkdownShortcutPlugin />
                    <CodeHighlightPlugin />
                    <ImagePlugin />
                    <YouTubePlugin />
                    <FormulaPlugin />
                </div>
            </div>
        </LexicalComposer>
    );
};

export default LexicalEditor;