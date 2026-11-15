export const formatNumber = (probability) => {
  if (probability !== 0 && (Math.abs(probability) < 0.0001 || Math.abs(probability) > 100000)) {
    return probability.toExponential(4);
  }
  if (Math.abs(Math.round(probability) - probability) < Number.EPSILON) {
    return Math.round(probability).toString();
  }
  return probability.toFixed(4);
};

export const calculateMeanAndStdDev = (data, type) => {
    // Split the trimmed string and convert to numbers
    const numbers = data.split(/[,\s]+/).filter(s => s !== '').map(Number).filter(n => !isNaN(n));
  
    if (numbers.length === 0) return { mean: NaN, stdDev: NaN };
  
    const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length;
    
    // Calculate variance
    const squareDiffs = numbers.map(value => Math.pow(value - mean, 2));
    const avgSquareDiff = type === 'sample'
      ? squareDiffs.reduce((a, b) => a + b, 0) / (numbers.length - 1)  // Sample variance formula
      : squareDiffs.reduce((a, b) => a + b, 0) / numbers.length;        // Population variance formula
  
    // A sample standard deviation needs at least two values
    const stdDev = (type === 'sample' && numbers.length < 2) ? NaN : Math.sqrt(avgSquareDiff);
    return { mean, stdDev };
  };
  
export const getRandomColor = () => {
    return '#' + Math.floor(Math.random() * 16777216).toString(16).padStart(6, '0');
  };
  
  
export const calculateChartRange = (userXRange, userYRange, distributions) => {
    let xMin, xMax, yMin, yMax;
  
    if (userXRange.min !== '' && userXRange.max !== '') {
      xMin = parseFloat(userXRange.min);
      xMax = parseFloat(userXRange.max);
    } else {
      // ?? (not ||) so a mean or standard deviation of exactly 0 is kept
      xMin = Math.min(...distributions.map(d => parseFloat(d.mean ?? d.average) - 5 * parseFloat(d.stdev ?? d.stdDev)));
      xMax = Math.max(...distributions.map(d => parseFloat(d.mean ?? d.average) + 5 * parseFloat(d.stdev ?? d.stdDev)));
    }
  
    yMin = userYRange.min !== '' ? parseFloat(userYRange.min) : 0;
    yMax = userYRange.max !== '' ? parseFloat(userYRange.max) : 'auto';
  
    return { xMin, xMax, yMin, yMax };
  };

  
export const lineWidthOptions = [
    { value: 1, label: 'Thin' },
    { value: 2, label: 'Normal' },
    { value: 3, label: 'Thick' },
    { value: 4, label: 'Very Thick' }
  ];
  
export const lineTypeOptions = [
    { value: 'solid', label: 'Solid' },
    { value: 'dashed', label: 'Dashed' },
    { value: 'dotted', label: 'Dotted' }
  ];
  
export const normalPDF = (x, mean, stdev) => {
    return (1 / (stdev * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mean) / stdev, 2));
  };

export const generateChartData = (range, distributions) => {
    const { xMin, xMax } = range;
    const data = [];

    // Guard against an empty or reversed range, which would otherwise never finish looping
    if (!(xMax > xMin)) return data;
    const steps = 200;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i * (xMax - xMin)) / steps;
      const point = { x };
      distributions.forEach(dist => {
        point[dist.id] = normalPDF(x, parseFloat(dist.mean ?? dist.average), parseFloat(dist.stdev ?? dist.stdDev));
      });
      data.push(point);
    }
    return data;
  };
