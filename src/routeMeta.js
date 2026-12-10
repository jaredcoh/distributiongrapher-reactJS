// Title and description for every indexable page. Used by the app (client navigation)
// and by scripts/prerender.js (static HTML for crawlers). Add new routes here.
import { ARTICLES } from './Pages.js';

export const SITE_URL = 'https://grapher.jaredscottcohen.com';
export const SITE_NAME = 'Multiple Normal Distributions Grapher';

const page = (title, description) => ({ title: `${title} | ${SITE_NAME}`, description });

export const ROUTE_META = {
  '/': {
    title: SITE_NAME,
    description: 'Free online tools to plot multiple normal distributions on one graph, calculate mean and standard deviation, run t-tests, find thresholds and percentages, and remove outliers.',
  },
  '/graph-mean-stdev': page('Plot Normal Curves from Mean and SD', 'Plot several normal distributions on one graph by entering each dataset\'s mean and standard deviation.'),
  '/graph-data': page('Plot Normal Curves from Pasted Data', 'Paste raw datapoints and plot a normal distribution for each dataset on a shared axis.'),
  '/calc-mean-stdev': page('Mean and Standard Deviation Calculator', 'Calculate the mean and the sample or population standard deviation of one or more datasets.'),
  '/ttest-matrix': page('T-Test Matrix Calculator', 'Compare several datasets at once with paired or unpaired t-tests and read the p-values in a matrix.'),
  '/calc-thres-percent': page('Threshold and Percentage Calculator', 'Find the threshold for a given percentage, or the percentage beyond a threshold, for normally distributed data.'),
  '/elim-outliers': page('Outlier Calculator (Grubbs\' Test)', 'Find and remove outliers from a dataset one at a time at your chosen confidence level.'),
  '/learn': page('Learn', 'Plain-language guides to normal distributions, standard deviation, z-scores, t-tests and outliers.'),
  '/about': page('About', 'What the Multiple Normal Distributions Grapher does, why it was built and how the math works.'),
  '/contact': page('Contact', 'Report a bug, request a feature or ask a question about the Multiple Normal Distributions Grapher.'),
  '/privacy-policy': page('Privacy Policy', 'How the Multiple Normal Distributions Grapher handles your data, cookies and advertising.'),
  ...Object.fromEntries(ARTICLES.map((a) => [`/learn/${a.slug}`, page(a.title, a.summary)])),
};
