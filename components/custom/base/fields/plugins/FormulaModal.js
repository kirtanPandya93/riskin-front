// components/custom/base/fields/plugins/FormulaModal.js
import React, { useState, useRef, useEffect } from 'react';
import { PiX, PiFunction, PiMathOperations } from 'react-icons/pi';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const FormulaModal = ({ isOpen, onClose, onInsert, initialFormula = '', isEditing = false }) => {
  const [formula, setFormula] = useState(initialFormula);
  const [inline, setInline] = useState(true);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const previewRef = useRef(null);
  const inputRef = useRef(null);

  // Common mathematical symbols and functions
  const mathSymbols = [
    { symbol: '\\alpha', label: 'α' },
    { symbol: '\\beta', label: 'β' },
    { symbol: '\\gamma', label: 'γ' },
    { symbol: '\\delta', label: 'δ' },
    { symbol: '\\epsilon', label: 'ε' },
    { symbol: '\\theta', label: 'θ' },
    { symbol: '\\lambda', label: 'λ' },
    { symbol: '\\mu', label: 'μ' },
    { symbol: '\\pi', label: 'π' },
    { symbol: '\\sigma', label: 'σ' },
    { symbol: '\\phi', label: 'φ' },
    { symbol: '\\omega', label: 'ω' },
  ];

  const mathOperators = [
    { symbol: '\\pm', label: '±' },
    { symbol: '\\times', label: '×' },
    { symbol: '\\div', label: '÷' },
    { symbol: '\\cdot', label: '·' },
    { symbol: '\\leq', label: '≤' },
    { symbol: '\\geq', label: '≥' },
    { symbol: '\\neq', label: '≠' },
    { symbol: '\\approx', label: '≈' },
    { symbol: '\\infty', label: '∞' },
    { symbol: '\\partial', label: '∂' },
    { symbol: '\\nabla', label: '∇' },
    { symbol: '\\rightarrow', label: '→' },
  ];

  const mathFunctions = [
    { template: '\\frac{a}{b}', label: 'Fraction', example: '\\frac{1}{2}' },
    { template: '\\sqrt{x}', label: 'Square Root', example: '\\sqrt{4}' },
    { template: '\\sqrt[n]{x}', label: 'Nth Root', example: '\\sqrt[3]{8}' },
    { template: 'x^{n}', label: 'Power', example: 'x^{2}' },
    { template: 'x_{n}', label: 'Subscript', example: 'x_{1}' },
    { template: '\\int_{a}^{b}', label: 'Integral', example: '\\int_{0}^{1} x dx' },
    { template: '\\sum_{i=1}^{n}', label: 'Sum', example: '\\sum_{i=1}^{n} i' },
    { template: '\\prod_{i=1}^{n}', label: 'Product', example: '\\prod_{i=1}^{n} i' },
    { template: '\\lim_{x \\to a}', label: 'Limit', example: '\\lim_{x \\to 0} \\frac{\\sin x}{x}' },
    { template: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}', label: 'Matrix', example: '\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}' },
    { template: '\\sin(x)', label: 'Sine', example: '\\sin(\\theta)' },
    { template: '\\cos(x)', label: 'Cosine', example: '\\cos(\\theta)' },
    { template: '\\tan(x)', label: 'Tangent', example: '\\tan(\\theta)' },
    { template: '\\log_{b}(x)', label: 'Logarithm', example: '\\log_{2}(8)' },
  ];

  useEffect(() => {
    if (previewRef.current) {
      try {
        katex.render(formula || '\\text{Preview will appear here}', previewRef.current, {
          throwOnError: false,
          displayMode: !inline,
          errorColor: '#cc0000',
        });
        setError('');
      } catch (e) {
        setError(e.message);
        previewRef.current.innerHTML = `<span style="color: #cc0000;">Error: ${e.message}</span>`;
      }
    }
  }, [formula, inline]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const insertSymbol = (symbol) => {
    if (inputRef.current) {
      const start = inputRef.current.selectionStart;
      const end = inputRef.current.selectionEnd;
      const newFormula = formula.substring(0, start) + symbol + formula.substring(end);
      setFormula(newFormula);
      
      // Set cursor position after inserted symbol
      setTimeout(() => {
        inputRef.current.focus();
        inputRef.current.setSelectionRange(start + symbol.length, start + symbol.length);
      }, 0);
    }
  };

  const handleSubmit = () => {
    if (!formula || !formula.trim()) {
      setError('Please enter a formula');
      return;
    }
    
    if (!error) {
      onInsert(formula, inline);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <PiFunction size={24} />
            {isEditing ? 'Edit Formula' : 'Insert Formula'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <PiX size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Formula Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              LaTeX Formula
            </label>
            <textarea
              ref={inputRef}
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00906D] focus:border-transparent font-mono text-sm"
              rows={4}
              placeholder="Enter LaTeX formula, e.g., x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}"
            />
            {error && (
              <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
          </div>

          {/* Display Mode */}
          <div className="mb-6">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={!inline}
                onChange={(e) => setInline(!e.target.checked)}
                className="text-[#00906D] focus:ring-[#00906D] rounded"
              />
              <span className="text-sm font-medium text-gray-700">
                Display as block formula (centered on new line)
              </span>
            </label>
          </div>

          {/* Preview */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preview
            </label>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg min-h-[80px] flex items-center justify-center">
              <div ref={previewRef} className="text-lg" />
            </div>
          </div>

          {/* Quick Insert Sections */}
          <div className="space-y-4">
            {/* Greek Letters */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Greek Letters</h4>
              <div className="flex flex-wrap gap-2">
                {mathSymbols.map((item) => (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => insertSymbol(item.symbol + ' ')}
                    className="px-3 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 font-mono"
                    title={item.symbol}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Math Operators */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Operators</h4>
              <div className="flex flex-wrap gap-2">
                {mathOperators.map((item) => (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => insertSymbol(item.symbol + ' ')}
                    className="px-3 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 font-mono"
                    title={item.symbol}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Functions */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Functions & Templates</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {mathFunctions.map((item) => (
                  <button
                    key={item.template}
                    type="button"
                    onClick={() => insertSymbol(item.template)}
                    className="px-3 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 text-left"
                  >
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-gray-500 font-mono">{item.example}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Quick Tips</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Use _ for subscripts (x_1) and ^ for superscripts (x^2)</li>
              <li>• Wrap multi-character sub/superscripts in braces: x^{10}</li>
              <li>• Use \frac{"{a}"}{"{b}"} for fractions</li>
              <li>• Use \sqrt{"{x}"} for square roots</li>
              <li>• Common functions: \sin, \cos, \tan, \log, \ln, \exp</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!!error || !formula || !formula.trim()}
            className="px-4 py-2 bg-[#00906D] text-white rounded-lg hover:bg-[#007a5c] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isEditing ? 'Update Formula' : 'Insert Formula'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormulaModal;