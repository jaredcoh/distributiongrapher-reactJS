import React, { useState } from 'react';
import jStat from 'jstat';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';


// p-value from t and df. Uses the lower tail so tiny p-values keep their precision.
const pFromT = (t, df, tailType) => {
  const oneTail = jStat.studentt.cdf(-Math.abs(t), df);
  return tailType === 'one-tailed' ? oneTail : 2 * oneTail;
};

const formatP = (p) => (p < 0.0001 && p > 0 ? p.toExponential(2) : p.toFixed(4));

// Welch's t-test from summary statistics (does not assume equal variances).
const welchT = (meanA, stdA, nA, meanB, stdB, nB) => {
  const vA = (stdA * stdA) / nA;
  const vB = (stdB * stdB) / nB;
  const t = (meanA - meanB) / Math.sqrt(vA + vB);
  const df = ((vA + vB) ** 2) / ((vA * vA) / (nA - 1) + (vB * vB) / (nB - 1));
  return { t, df };
};

const CalcTTest = () => {
  const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const getTextColor = (bgColor) => {
    const r = parseInt(bgColor.slice(1, 3), 16);
    const g = parseInt(bgColor.slice(3, 5), 16);
    const b = parseInt(bgColor.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? '#000' : '#fff'; // Black for light colors, white for dark colors
  };

  const [rows, setRows] = useState([
    { datasetId: 1, label: '', mean: 0, std: 0, n: 0, color: "#000" },
    { datasetId: 2, label: '', mean: 0, std: 0, n: 0, color: "#999" }
  ]);
  const [tailType, setTailType] = useState('two-tailed');
  const [pValues, setPValues] = useState([]);
  const [highlightCondition, setHighlightCondition] = useState('less'); // Dropdown for less/greater
  const [highlightThreshold, setHighlightThreshold] = useState(0.05);  // Input value for threshold

  const addRow = () => {
    const newRowId = rows.length + 1;
    const newColor = getRandomColor();
    setRows([...rows, { datasetId: newRowId, label: '', mean: 0, std: 0, n: 0, color: newColor }]);
  };

  const removeRow = (index) => {
    if (rows.length > 1) {
      const newRows = rows.filter((_, i) => i !== index);
      newRows.forEach((row, idx) => row.datasetId = idx + 1);
      setRows(newRows);
    }
  };

  const handleInputChange = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  
  const calculatePValues = () => {
    const resultsMatrix = Array(rows.length).fill(null).map(() => Array(rows.length).fill(null));

    for (let i = 0; i < rows.length; i++) {
      for (let j = 0; j < rows.length; j++) {
        if (i !== j) {
          resultsMatrix[i][j] = calculateTTest(rows[i], rows[j]);
        }
      }
    }

    setPValues(resultsMatrix);
  };

  const calculateTTest = (a, b) => {
    const na = { tValue: 'N/A', pValFormatted: 'N/A' };
    const meanA = Number(a.mean), stdA = Number(a.std), nA = Number(a.n);
    const meanB = Number(b.mean), stdB = Number(b.std), nB = Number(b.n);
    if ([meanA, stdA, nA, meanB, stdB, nB].some(v => !isFinite(v))) return na;
    if (nA < 2 || nB < 2 || stdA < 0 || stdB < 0) return na;

    const { t, df } = welchT(meanA, stdA, nA, meanB, stdB, nB);
    if (!isFinite(t) || !isFinite(df)) return na;
    return { tValue: t.toFixed(4), pValFormatted: formatP(pFromT(t, df, tailType)) };
  };


  const shouldHighlight = (pVal) => {
    if (highlightCondition === 'less') {
      return pVal < highlightThreshold;
    } else {
      return pVal > highlightThreshold;
    }
  };

  return (
    <div className='t-test-container'>
          <table className='t-test-table'>
            <thead>
              <tr>
                <th></th>
                <th className="center">Dataset ID</th>
                <th className="center">Label</th>
                <th className="center">Mean</th>
                <th className="center">Standard Deviation</th>
                <th className="center">N</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  <td>
                    {index > 0 && (
                      <button 
                        title="Remove row" 
                        onClick={() => removeRow(index)} 
                        className="remove-row-button" 
                        style={{ backgroundColor: row.color, color: getTextColor(row.color) }}>
                        X
                      </button>
                    )}
                  </td>
                  <td className="center">{row.datasetId}</td>
                  <td className="center">
                    <input
                      type="text"
                      value={row.label}
                      onChange={(e) => handleInputChange(index, 'label', e.target.value)}
                      style={{ borderColor: row.color }}
                    />
                  </td>
                  <td className="center">
                    <input
                      type="number"
                      value={row.mean}
                      onChange={(e) => handleInputChange(index, 'mean', e.target.value)}
                    />
                  </td>
                  <td className="center">
                    <input
                      type="number"
                      value={row.std}
                      onChange={(e) => handleInputChange(index, 'std', e.target.value)}
                    />
                  </td>
                  <td className="center">
                    <input
                      type="number"
                      value={row.n}
                      onChange={(e) => handleInputChange(index, 'n', e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          

          <div className="add-row-button-container">
            <button onClick={addRow} className="add-row-button">Add Row</button>
          </div>

          <hr className="divider" />

          
          <div className="tail-type-dropdown">
            <label htmlFor="tailType">Select Tail Type: </label>
            <select id="tailType" value={tailType} onChange={(e) => setTailType(e.target.value)}>
              <option value="two-tailed">Two-Tailed</option>
              <option value="one-tailed">One-Tailed</option>
            </select>
          </div>
          
          
          <div className="highlight-options"  title="A p-value indicates the probability of observing the data, given that the null hypothesis is true. The chosen p-value (between 0 and 1) suggests statistical significance, meaning there's less than a <p-value> chance the observed results are due to random variation. A 95% confidence interval is normal, so 0.05 best represents this">
            <label htmlFor="highlightCondition" >Highlight if p-value is: </label>
            <select id="highlightCondition" value={highlightCondition} onChange={(e) => setHighlightCondition(e.target.value)}>
              <option value="less">Less than</option>
              <option value="greater">Greater than</option>
            </select>
            <input 
              type="number" 
              value={highlightThreshold} 
              onChange={(e) => setHighlightThreshold(Number(e.target.value))} 
              step="0.01"
              min="0" 
              max="2"
            />
          </div>
          <button onClick={calculatePValues} className="process-button">Calculate T-Test</button>
          {pValues.length > 0 && (
            <table className="results-table">
              <thead>
                <tr>
                  <th></th>
                  {rows.map((row, index) => (
                    <th key={index}>{row.label || "Dataset " + row.datasetId}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    <th>{row.label || "Dataset " + row.datasetId}</th>
                    {pValues[rowIndex]?.map((cell, colIndex) => (
                      <td
                        key={colIndex}
                        className={cell && shouldHighlight(parseFloat(cell.pValFormatted)) ? 'highlight' : ''}
                      >
                        {cell ? cell.pValFormatted : 'N/A'}
                      </td>
                    )) || <td>N/A</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          
            
          )}
    </div>
  );
};

export default CalcTTest;
