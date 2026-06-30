
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { mergeRegister } from '@lexical/utils';
import {
    $getSelection,
    $isRangeSelection,
    CAN_REDO_COMMAND,
    CAN_UNDO_COMMAND,
    FORMAT_ELEMENT_COMMAND,
    FORMAT_TEXT_COMMAND,
    REDO_COMMAND,
    SELECTION_CHANGE_COMMAND,
    UNDO_COMMAND,
} from 'lexical';
import { $setBlocksType, $getNearestNodeOfType } from '@lexical/selection';
import { $createHeadingNode, $createQuoteNode } from '@lexical/rich-text';
import { $createListNode } from '@lexical/list';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ImRedo, ImUndo } from "react-icons/im";
import { FaAlignCenter, FaAlignJustify, FaAlignLeft, FaAlignRight, FaBold, FaItalic, FaStrikethrough, FaUnderline } from 'react-icons/fa6';
import { $createCodeNode } from '@lexical/code';

const LowPriority = 1;

function Divider() {
    return <div className="divider" />;
}

export default function ToolbarPlugin() {
    const [editor] = useLexicalComposerContext();
    const toolbarRef = useRef(null);
    const [canUndo, setCanUndo] = useState(false);
    const [canRedo, setCanRedo] = useState(false);
    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);
    const [isUnderline, setIsUnderline] = useState(false);
    const [isStrikethrough, setIsStrikethrough] = useState(false);
    const [blockType, setBlockType] = useState('paragraph');


    const $updateToolbar = useCallback(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
            // Update text format
            setIsBold(selection.hasFormat('bold'));
            setIsItalic(selection.hasFormat('italic'));
            setIsUnderline(selection.hasFormat('underline'));
            setIsStrikethrough(selection.hasFormat('strikethrough'));
        }
    }, []); // Note: You might need to add 'editor' to the dependency array if $getSelection/$isRangeSelection depend on it implicitly,
    //       but based on standard Lexical patterns, this is likely correct as is.
    const formatBlock = (type) => {
        if (blockType !== type) {
            activeEditor.update(() => {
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
                        default: // paragraph
                            $setBlocksType(selection, () => $createParagraphNode());
                            break;
                    }
                }
            });
        }
   };
    useEffect(() => {
        return mergeRegister(
            editor.registerUpdateListener(({ editorState }) => {
                editorState.read(() => {
                    $updateToolbar();
                });
            }),
            editor.registerCommand(
                SELECTION_CHANGE_COMMAND,
                (_payload, _newEditor) => {
                    $updateToolbar();
                    return false;
                },
                LowPriority,
            ),
            editor.registerCommand(
                CAN_UNDO_COMMAND,
                (payload) => {
                    setCanUndo(payload);
                    return false;
                },
                LowPriority,
            ),
            editor.registerCommand(
                CAN_REDO_COMMAND,
                (payload) => {
                    setCanRedo(payload);
                    return false;
                },
                LowPriority,
            ),
        );
    }, [editor, $updateToolbar]);

    return (
        <div className="flex flex-row gap-1 items-center my-5" ref={toolbarRef}>

            <select
                className="p-1 border-0 rounded bg-transparent text-sm mr-1 h-8 focus:outline-none hover:bg-gray-200"
                value={blockType}
                onChange={(e) => formatBlock(e.target.value)}
            >
                <option value="paragraph">Paragraph</option>
                <option value="h1">Heading 1</option>
                <option value="h2">Heading 2</option>
                <option value="h3">Heading 3</option>
                <option value="ul">Bullet List</option>
                <option value="ol">Numbered List</option>
                <option value="quote">Quote</option>
                <option value="code">Code Block</option>
            </select>
            <button
                type='button'
                disabled={!canUndo}
                onClick={() => {
                    editor.dispatchCommand(UNDO_COMMAND, undefined);
                }}
                className={` text-[24px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md ${canUndo ? ' text-black bg-[#00000012]' : 'text-[#bdbdbd]'}`}
                aria-label="Undo">
                <ImUndo />
            </button>
            <button
                type='button'
                disabled={!canRedo}
                onClick={() => {
                    editor.dispatchCommand(REDO_COMMAND, undefined);
                }}
                className={` text-[24px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md ${canRedo ? ' text-black bg-[#00000012]' : 'text-[#bdbdbd]'}`}
                aria-label="Redo">
                <ImRedo />

            </button>
            <Divider />
            <button
                type='button'
                onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
                }}
                className={` text-[20px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md ${isBold ? ' text-black bg-[#00000012]' : 'text-[#bdbdbd]'}`}
                aria-label="Format Bold">

                <FaBold />

            </button>
            <button
                type='button'
                onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic');
                }}
                className={` text-[20px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md ${isItalic ? ' text-black bg-[#00000012]' : 'text-[#bdbdbd]'}`}
                aria-label="Format Italics">
                <FaItalic />
            </button>
            <button
                type='button'
                onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline');
                }}
                className={` text-[24px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md ${isUnderline ? ' text-black bg-[#00000012]' : 'text-[#bdbdbd]'}`}
                aria-label="Format Underline">
                <FaUnderline />

            </button>
            <button
                type='button'
                onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough');
                }}
                className={` text-[24px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md ${isStrikethrough ? ' text-black bg-[#00000012]' : 'text-[#bdbdbd]'}`}
                aria-label="Format Strikethrough">
                <FaStrikethrough />

            </button>
            <Divider />
            <button
                type='button'
                onClick={() => {
                    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'left');
                }}
                className={` text-[24px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md text-black`}
                aria-label="Left Align">
                <FaAlignLeft />

            </button>
            <button
                type='button'
                onClick={() => {
                    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'center');
                }}
                className={` text-[24px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md text-black`}
                aria-label="Center Align">
                <FaAlignCenter />

            </button>
            <button
                type='button'
                onClick={() => {
                    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'right');
                }}
                className={` text-[24px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md text-black`}
                aria-label="Right Align">
                <FaAlignRight />

            </button>
            <button
                type='button'
                onClick={() => {
                    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'justify');
                }}
                className={` text-[24px] flex items-center justify-center p-2 h-[34px] w-[34px] rounded-md ${isStrikethrough ? ' text-black bg-[#00000012]' : 'text-[#bdbdbd]'}`}
                aria-label="Justify Align">
                <FaAlignJustify />

            </button>{' '}
        </div>
    );
}