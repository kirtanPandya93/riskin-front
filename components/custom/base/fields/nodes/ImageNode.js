// nodes/ImageNode.js
import React from 'react';
import { DecoratorNode, createCommand } from 'lexical';

function ImageComponent({ src, altText, nodeKey }) {
  return (
    <img
      src={src}
      alt={altText}
      data-lexical-key={nodeKey}
      className="block max-w-full h-auto my-2 rounded"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"%3E%3Crect width="200" height="150" fill="%23f3f4f6"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%239ca3af" font-family="Arial" font-size="14"%3EImage not found%3C/text%3E%3C/svg%3E';
      }}
    />
  );
}

export class ImageNode extends DecoratorNode {
  static getType() {
    return 'image';
  }

  static clone(node) {
    return new ImageNode(node.__src, node.__altText, node.__key);
  }

  static importJSON(serializedNode) {
    const { src, altText } = serializedNode;
    return $createImageNode({ src, altText });
  }

  exportJSON() {
    return {
      type: 'image',
      version: 1,
      src: this.__src,
      altText: this.__altText,
    };
  }

  constructor(src, altText, key) {
    super(key);
    this.__src = src;
    this.__altText = altText || 'Image';
  }

  createDOM(config) {
    const span = document.createElement('span');
    const theme = config.theme;
    const className = theme.image;
    if (className !== undefined) {
      span.className = className;
    }
    return span;
  }

  updateDOM() {
    return false;
  }

  decorate(editor, config) {
    return (
      <ImageComponent
        src={this.__src}
        altText={this.__altText}
        nodeKey={this.__key}
      />
    );
  }

  isInline() {
    return false;
  }

  isKeyboardSelectable() {
    return true;
  }
}

export function $createImageNode({ src, altText }) {
  return new ImageNode(src, altText);
}

export function $isImageNode(node) {
  return node instanceof ImageNode;
}

export const INSERT_IMAGE_COMMAND = createCommand('INSERT_IMAGE_COMMAND');