// plugins/YouTubePlugin.js
import { useEffect } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { INSERT_YOUTUBE_COMMAND, $createYouTubeNode } from '../nodes/YouTubeNode';
import { $getSelection, $isRangeSelection, COMMAND_PRIORITY_EDITOR } from 'lexical';

export function YouTubePlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerCommand(
      INSERT_YOUTUBE_COMMAND,
      (videoID) => {
        const selection = $getSelection();
        if ($isRangeSelection(selection) && videoID) {
          const youTubeNode = $createYouTubeNode(videoID);
          selection.insertNodes([youTubeNode]);
        }
        return true;
      },
      COMMAND_PRIORITY_EDITOR
    );
  }, [editor]);

  return null;
}