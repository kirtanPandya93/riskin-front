// nodes/YouTubeNode.js
import React from 'react';
import { DecoratorNode, createCommand } from 'lexical';

function YouTubeComponent({ videoID, nodeKey }) {
    return (
        <div data-lexical-key={nodeKey} className="my-4 relative aspect-video max-w-full">
            <iframe
                width="100%"
                height="315"
                src={`https://www.youtube.com/embed/${videoID}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={`YouTube video ${videoID}`}
                className="absolute top-0 left-0 w-full h-full rounded"
                style={{ aspectRatio: '16 / 9' }}
            />
        </div>
    );
}

export class YouTubeNode extends DecoratorNode {
  static getType() {
    return 'youtube';
  }

  static clone(node) {
    return new YouTubeNode(node.__id, node.__key);
  }

  static importJSON(serializedNode) {
    const { videoID } = serializedNode;
    return $createYouTubeNode(videoID);
  }

  exportJSON() {
    return {
      type: 'youtube',
      version: 1,
      videoID: this.__id,
    };
  }

  constructor(id, key) {
    super(key);
    this.__id = id;
  }

  createDOM(config) {
    const div = document.createElement('div');
    const theme = config.theme;
    const className = theme.youtube;
    if (className !== undefined) {
      div.className = className;
    }
    return div;
  }

  updateDOM() {
    return false;
  }

  decorate(editor, config) {
    return <YouTubeComponent videoID={this.__id} nodeKey={this.getKey()} />;
  }

  isInline() {
    return false;
  }

  isKeyboardSelectable() {
    return true;
  }
}

export function $createYouTubeNode(videoID) {
  return new YouTubeNode(videoID);
}

export function $isYouTubeNode(node) {
  return node instanceof YouTubeNode;
}

export const INSERT_YOUTUBE_COMMAND = createCommand('INSERT_YOUTUBE_COMMAND');