// components/custom/base/fields/plugins/FormulaPlugin.js
import React, { useCallback, useEffect, useState } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getSelection, $isRangeSelection, COMMAND_PRIORITY_EDITOR, COMMAND_PRIORITY_LOW, CLICK_COMMAND } from 'lexical';
import { INSERT_FORMULA_COMMAND, EDIT_FORMULA_COMMAND, $createFormulaNode, $isFormulaNode, FormulaNode } from '../nodes/FormulaNode';
import { $getNearestNodeFromDOMNode } from 'lexical';
import FormulaModal from './FormulaModal';

export function FormulaPlugin() {
  const [editor] = useLexicalComposerContext();
  const [showModal, setShowModal] = useState(false);
  const [editingFormula, setEditingFormula] = useState(null);
  const [editingNode, setEditingNode] = useState(null);

  useEffect(() => {
    return editor.registerCommand(
      INSERT_FORMULA_COMMAND,
      (payload) => {
        setEditingFormula(null);
        setEditingNode(null);
        setShowModal(true);
        return true;
      },
      COMMAND_PRIORITY_EDITOR
    );
  }, [editor]);

  useEffect(() => {
    return editor.registerCommand(
      EDIT_FORMULA_COMMAND,
      (payload) => {
        const { formula, node } = payload;
        setEditingFormula(formula);
        setEditingNode(node);
        setShowModal(true);
        return true;
      },
      COMMAND_PRIORITY_LOW
    );
  }, [editor]);

  useEffect(() => {
    return editor.registerCommand(
      CLICK_COMMAND,
      (payload) => {
        const event = payload;
        const node = $getNearestNodeFromDOMNode(event.target);
        
        if ($isFormulaNode(node)) {
          event.preventDefault();
          event.stopPropagation();
          
          editor.dispatchCommand(EDIT_FORMULA_COMMAND, {
            formula: node.getFormula(),
            node: node,
          });
          return true;
        }
        return false;
      },
      COMMAND_PRIORITY_LOW
    );
  }, [editor]);

  const insertFormula = useCallback((formula, inline) => {
    editor.update(() => {
      if (editingNode && editingNode.setFormula) {
        // Update existing formula
        editingNode.setFormula(formula);
      } else {
        // Insert new formula
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          const formulaNode = $createFormulaNode(formula, inline);
          selection.insertNodes([formulaNode]);
        }
      }
    });
    setShowModal(false);
    setEditingFormula(null);
    setEditingNode(null);
  }, [editor, editingNode]);

  const onClose = () => {
    setShowModal(false);
    setEditingFormula(null);
    setEditingNode(null);
  };

  return (
    <>
      {showModal && (
        <FormulaModal
          isOpen={showModal}
          onClose={onClose}
          onInsert={insertFormula}
          initialFormula={editingFormula || ''}
          isEditing={!!editingNode}
        />
      )}
    </>
  );
}