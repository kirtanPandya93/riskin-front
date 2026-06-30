// components/custom/base/fields/nodes/FormulaNode.js
import React, { useEffect, useRef, useState } from 'react';
import { DecoratorNode, createCommand, $getNodeByKey } from 'lexical';
import katex from 'katex';
import 'katex/dist/katex.min.css';

function FormulaComponent({ formula, nodeKey, inline }) {
  const katexElRef = useRef(null);
  const [error, setError] = useState(false);
  
  useEffect(() => {
    if (katexElRef.current) {
      try {
        katex.render(formula, katexElRef.current, {
          throwOnError: false,
          displayMode: !inline,
          errorColor: '#cc0000',
          strict: false,
          trust: true,
          macros: {
            "\\RR": "\\mathbb{R}",
            "\\NN": "\\mathbb{N}",
            "\\ZZ": "\\mathbb{Z}",
            "\\QQ": "\\mathbb{Q}",
            "\\CC": "\\mathbb{C}",
          }
        });
        setError(false);
      } catch (e) {
        console.error('KaTeX error:', e);
        setError(true);
        katexElRef.current.innerHTML = `<span style="color: #cc0000;">Formula Error: ${e.message}</span>`;
      }
    }
  }, [formula, inline]);
  
  return (
    <span
      className={`formula-node ${inline ? 'formula-inline' : 'formula-block'} ${error ? 'formula-error' : ''}`}
      data-lexical-key={nodeKey}
      contentEditable={false}
      style={{
        cursor: 'pointer',
        userSelect: 'none',
        display: inline ? 'inline-block' : 'block',
        margin: inline ? '0 2px' : '16px 0',
        textAlign: !inline ? 'center' : 'inherit',
        padding: '2px 4px',
        backgroundColor: error ? '#ffebee' : '#f5f5f5',
        borderRadius: '4px',
        border: error ? '1px solid #ffcdd2' : '1px solid #e0e0e0',
        verticalAlign: inline ? 'middle' : 'baseline',
      }}
    >
      <span ref={katexElRef} />
    </span>
  );
}

export class FormulaNode extends DecoratorNode {
  static getType() {
    return 'formula';
  }

  static clone(node) {
    return new FormulaNode(node.__formula, node.__inline, node.__key);
  }

  static importJSON(serializedNode) {
    const { formula, inline } = serializedNode;
    return $createFormulaNode(formula, inline);
  }

  exportJSON() {
    return {
      type: 'formula',
      version: 1,
      formula: this.__formula,
      inline: this.__inline,
    };
  }

  constructor(formula, inline = true, key) {
    super(key);
    this.__formula = formula;
    this.__inline = inline;
  }

  createDOM(config) {
    const span = document.createElement('span');
    const theme = config.theme;
    const className = theme.formula;
    if (className !== undefined) {
      span.className = className;
    }
    return span;
  }

  updateDOM() {
    return false;
  }

  getFormula() {
    return this.__formula;
  }

  setFormula(formula) {
    const writableSelf = this.getWritable();
    writableSelf.__formula = formula;
  }

  isInline() {
    return this.__inline;
  }

  decorate(editor, config) {
    return (
      <FormulaComponent
        formula={this.__formula}
        inline={this.__inline}
        nodeKey={this.__key}
      />
    );
  }

  isKeyboardSelectable() {
    return true;
  }
}

export function $createFormulaNode(formula, inline = true) {
  return new FormulaNode(formula, inline);
}

export function $isFormulaNode(node) {
  return node instanceof FormulaNode;
}

export const INSERT_FORMULA_COMMAND = createCommand('INSERT_FORMULA_COMMAND');
export const EDIT_FORMULA_COMMAND = createCommand('EDIT_FORMULA_COMMAND');