// plugins/CodeHighlightPlugin.js
import { useEffect } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getRoot } from 'lexical';
import { $isCodeNode } from '@lexical/code';

// If you want to use Prism.js for syntax highlighting:
// import Prism from 'prismjs';
// import 'prismjs/themes/prism-tomorrow.css';

export function CodeHighlightPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        // You can traverse the tree to find code nodes and apply highlighting
        // For now, this is a placeholder that doesn't break
        const root = $getRoot();
        const children = root.getChildren();
        
        children.forEach(child => {
          if ($isCodeNode(child)) {
            // Apply code highlighting logic here if needed
            // For basic functionality, the theme styling is often sufficient
          }
        });
      });
    });
  }, [editor]);

  return null;
}