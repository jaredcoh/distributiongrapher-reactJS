import React, { useState } from 'react';
import 'katex/dist/katex.min.css';
import { jStat } from 'jstat'; // Import jStat for statistical calculations


const getRandomColor = () => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};



const getContrastYIQ = (hexcolor) => {
  if (!hexcolor) return 'black'; // Fallback if hexcolor is undefined
  const r = parseInt(hexcolor.slice(1, 3), 16);
  const g = parseInt(hexcolor.slice(3, 5), 16);
  const b = parseInt(hexcolor.slice(5, 7), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return (yiq >= 128) ? 'black' : 'white'; // Return black for light colors and white for dark colors
};

// Helper function to calculate mean
function calculateMean(values) {
  return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2);
}

// Helper function to calculate variance
function calculateVariance(values, isSample = true) {
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values
    .map(value => (value - mean) ** 2)
    .reduce((a, b) => a + b, 0) / (isSample ? values.length - 1 : values.length);
  return variance;
}

// Helper function to calculate standard deviation
function calculateStandardDeviation(variance) {
  return Math.sqrt(variance).toFixed(2);
}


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

function MeanAndStdDev() {
  const [highlightCondition, setHighlightCondition] = useState('less'); // Dropdown for less/greater
  const [highlightThreshold, setHighlightThreshold] = useState(0.05);  // Input value for threshold
  const [stdevType, setStdevType] = useState('sample'); 
  const [tTestType, setTTestType] = useState('unpaired'); 
  const [tailType, setTailType] = useState('one-tailed');
  const [pValues, setPValues] = useState([]);
  const [rows, setRows] = useState([{ 
    numbers: '', 
    label: '', 
    datasetId: 1, 
    mean: 0, 
    sampleStd: 0, 
    populationStd: 0, 
    sampleVar: 0, 
    populationVar: 0, 
    count: 0,
    std: 0,  // Add this line
    n: 0,    // Add this line
    color: getRandomColor() 
  }, { 
    numbers: '', 
    label: '', 
    datasetId: 2, 
    mean: 0, 
    sampleStd: 0, 
    populationStd: 0, 
    sampleVar: 0, 
    populationVar: 0, 
    count: 0,
    std: 0,  // Add this line
    n: 0,    // Add this line
    color: getRandomColor() 
  }]);
  const areSampleSizesEqual = () => {
    const sampleCounts = rows.map(row => row.count);
    return sampleCounts.every(count => count === sampleCounts[0]);
  };


  const addRow = () => {
    const newRowId = rows.length + 1;
    const newColor = getRandomColor();
    setRows([...rows, { 
      numbers: '', 
      label: '', 
      datasetId: newRowId, 
      mean: 0, 
      sampleStd: 0, 
      populationStd: 0, 
      sampleVar: 0, 
      populationVar: 0, 
      std: 0,  // Add this line
      n: 0,    // Add this line
      count: 0,
      color: newColor 
    }]);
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

    const numbersArray = newRows[index].numbers  
      .trim()                        // Step 1: Trim leading/trailing whitespace
      .replace(/[,\s]+$/, '')        // Step 2: Remove any trailing commas or spaces
      .split(/[,\s]+/)               // Step 3: Split by any sequence of commas or whitespace
      .filter(s => s !== '')         // Ignore empty entries (e.g. a leading comma)
      .map(Number)                   // Step 4: Convert each to a Number
      .filter(n => !isNaN(n));       // Step 5: Filter out non-numeric entries;

    const numberCount = numbersArray.length;

    if (numberCount > 0) {
      const values = numbersArray.map(Number);
      newRows[index].mean = calculateMean(values);
      const sampleVariance = calculateVariance(values, true);
      const populationVariance = calculateVariance(values, false);
      newRows[index].sampleVar = sampleVariance.toFixed(2);
      newRows[index].populationVar = populationVariance.toFixed(2);
      newRows[index].sampleStd = calculateStandardDeviation(sampleVariance);
      newRows[index].populationStd = calculateStandardDeviation(populationVariance);
          // Set std and n properties
      newRows[index].std = stdevType === 'sample' ? newRows[index].sampleStd : newRows[index].populationStd;
      newRows[index].n = numberCount;
    } else {
      newRows[index].mean = 0;
      newRows[index].sampleStd = 0;
      newRows[index].populationStd = 0;
      newRows[index].sampleVar = 0;
      newRows[index].populationVar = 0;
    }

    newRows[index].count = numberCount;

    setRows(newRows);
  };

  const parseNumbers = (text) =>
    text.split(/[,\s]+/).filter(s => s !== '').map(Number).filter(n => !isNaN(n));

  const statsOf = (arr) => {
    const n = arr.length;
    const mean = arr.reduce((a, b) => a + b, 0) / n;
    const ss = arr.reduce((a, b) => a + (b - mean) ** 2, 0);
    const variance = ss / (n - 1); // t-tests always use the sample standard deviation
    return { n, mean, std: Math.sqrt(variance) };
  };

  const calculatePValues = () => {
    const resultsMatrix = Array(rows.length).fill(null).map(() => Array(rows.length).fill(null));
    const parsed = rows.map(row => parseNumbers(row.numbers));

    for (let i = 0; i < rows.length; i++) {
      for (let j = 0; j < rows.length; j++) {
        if (i !== j) {
          resultsMatrix[i][j] = calculateTTest(parsed[i], parsed[j]);
        }
      }
    }

    setPValues(resultsMatrix);
  };

  const calculateTTest = (a, b) => {
    const na = { tValue: 'N/A', pValFormatted: 'N/A' };
    let t;
    let df;

    if (tTestType === 'paired') {
      if (a.length !== b.length || a.length < 2) return na;
      const diffs = a.map((v, k) => v - b[k]);
      const d = statsOf(diffs);
      t = d.mean / (d.std / Math.sqrt(d.n));
      df = d.n - 1;
    } else {
      if (a.length < 2 || b.length < 2) return na;
      const sa = statsOf(a);
      const sb = statsOf(b);
      ({ t, df } = welchT(sa.mean, sa.std, sa.n, sb.mean, sb.std, sb.n));
    }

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
    <div className='mean-std-dev-container'>
      <table className='t-test-table'>
        <thead>  
          <tr>
            <th></th>
            <th className="center">Dataset ID</th>
            <th className="center">Label</th>
            <th className="center">Add Numbers Here</th>
            <th className="center">N</th>
            <th className="center">Mean</th>
            <th className="center">
              <div>
              <select
                  value={stdevType}
                  onChange={(e) => setStdevType(e.target.value)} 
                >
                  <option value="sample">Sample</option>
                  <option value="population">Population</option>
                </select>
              </div>
              Standard Deviation</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>
                {index > 0 && (
                  <button 
                    onClick={() => removeRow(index)} 
                    className="remove-row-button" 
                    style={{ backgroundColor: row.color, color: getContrastYIQ(row.color), 
                            borderColor: index === 0 ? '#000000' : row.color}}>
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
                  style={{ borderColor: index === 0 ? '#000000' : row.color }} // Outline color for the label// Outline color for the label
                />
              </td>
              <td className="center">
                <textarea
                  rows="2"
                  value={row.numbers}
                  onChange={(e) => handleInputChange(index, 'numbers', e.target.value)}
                  style={{ borderColor: index === 0 ? '#000000' : row.color }}
                />
              </td>
              <td className="center">{row.count}</td>
              <td className="center">{row.mean}</td>
              <td className="center">
                {stdevType === 'sample' ? row.sampleStd : row.populationStd}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div class="add-row-button-container"><button class="add-row-button" onClick={addRow}>Add Row</button></div>
      <hr className="divider" />
      <div className="dropdown-container">
        <div className="dropdown-row">
          <label title="determines whether the t-test is paired or unpaired (paired=data is dependent on eachother, unparied=data is indepdnent) " className="t-test-type">T-Test Type: </label>
          <select
            className="dropdown-label"
            id="t-test-type"
            value={tTestType}
            onChange={(e) => setTTestType(e.target.value)}
            disabled={!areSampleSizesEqual()} // Disable if sample sizes are not equal
          >
            {areSampleSizesEqual() ? (
              <>
                <option value="paired">Paired</option>
                <option value="unpaired">Unpaired</option>
              </>
            ) : (
              <option value="unpaired">Unpaired</option> // Only show unpaired option
            )}
          </select>
        </div>

        <div className="dropdown-row">
          <label title="determines whether the t-test is one-tailed or two-tailed (one-tailed=only one tail is significant, two-tailed=both tails are significant)" className="tail-type">Tail Type: </label>
          <select
            className="dropdown-label"
            id="tail-type"
            value={tailType}
            onChange={(e) => setTailType(e.target.value)}
          >
            <option value="one-tailed">One-Tailed</option>
            <option value="two-tailed">Two-Tailed</option>
          </select>
        </div>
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
}

export default MeanAndStdDev;
