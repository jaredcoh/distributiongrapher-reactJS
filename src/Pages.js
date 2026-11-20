import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

const CONTACT_EMAIL = 'jaredscohen2000@gmail.com';
const UPDATED = 'November 2026';

function usePageTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

function Page({ title, children }) {
  usePageTitle(`${title} | Multiple Normal Distributions Grapher`);
  return (
    <div className="homepage-container">
      <div className="content-page">
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <Page title="Privacy Policy">
      <p><em>Last updated: {UPDATED}</em></p>
      <p>
        This policy explains what happens to information when you use the Multiple Normal Distributions
        Grapher at grapher.jaredscottcohen.com. The short version: the numbers you enter into the tools
        stay in your browser, and the site does not ask you to create an account.
      </p>

      <h3>Data you enter into the tools</h3>
      <p>
        The graphs and calculators (means and standard deviations, t-tests, thresholds and percentages,
        and outlier removal) run entirely in your web browser. The datasets you type or paste are not
        sent to a server, are not stored by this site, and disappear when you close or refresh the page.
      </p>

      <h3>Information collected automatically</h3>
      <p>
        Like most websites, the hosting provider (Netlify) may keep standard server logs, such as IP
        address, browser type, pages requested and the time of the request. These logs are used for
        security and to keep the site running.
      </p>

      <h3>Advertising and cookies</h3>
      <p>
        This site uses Google AdSense to show ads. Google and its advertising partners may use cookies,
        including the DoubleClick cookie, and similar technologies to show ads based on your visits to
        this and other websites. Google's use of advertising cookies lets it and its partners serve ads
        based on your visit to this site and other sites on the internet.
      </p>
      <p>
        You can opt out of personalized advertising by visiting{' '}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
        You can also visit{' '}
        <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">aboutads.info</a>{' '}
        to opt out of some third-party vendors' use of cookies for personalized advertising. To learn how
        Google uses information from sites that use its services, see{' '}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          How Google uses information from sites or apps that use our services
        </a>.
      </p>
      <p>
        If you are in the European Economic Area, the United Kingdom or Switzerland, you will be shown a
        consent message that lets you choose whether to allow cookies used for ads.
      </p>

      <h3>Email</h3>
      <p>
        If you email a bug report or feature request, I will see your email address and the contents of
        your message. I use it only to reply and will not share it.
      </p>

      <h3>Children</h3>
      <p>The site is not directed at children under 13, and I do not knowingly collect information from them.</p>

      <h3>Changes</h3>
      <p>If this policy changes, the date at the top of this page will be updated.</p>

      <h3>Contact</h3>
      <p>Questions about this policy can be sent to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </Page>
  );
}

export function About() {
  return (
    <Page title="About">
      <p>
        The Multiple Normal Distributions Grapher is a free set of statistics tools I built because I could
        not find a simple site that plots several normal distributions on one graph. Most graphing tools show
        one curve at a time. When you are comparing groups (for example, test scores from two classes, or
        measurements from two machines) it is much easier to see the difference when the curves share an axis.
      </p>
      <p>The site has two kinds of tools:</p>
      <ul>
        <li><strong>Plot:</strong> draw any number of normal curves from means and standard deviations, or paste raw data and let the site work out the curves.</li>
        <li><strong>Calculate:</strong> mean and standard deviation, a t-test matrix between several datasets, thresholds and percentages, and outlier removal.</li>
      </ul>
      <p>
        Everything runs in your browser, so your data is never uploaded. The math uses the open source jStat
        library for distribution functions. I tested the t-test, threshold and outlier tools against hand
        calculations, and the <Link to="/learn">Learn section</Link> explains the methods behind each tool so you
        can judge whether they fit your data.
      </p>
      <p>
        I am a developer and I keep improving the site as people report bugs and ask for features. You can see
        my other projects at{' '}
        <a href="https://www.jaredscottcohen.com" target="_blank" rel="noopener noreferrer">jaredscottcohen.com</a>.
        If something looks wrong, please <Link to="/contact">tell me</Link>.
      </p>
      <p>
        These tools are meant for learning, homework and quick checks. They are not a substitute for
        professional statistical software or advice when the stakes are high.
      </p>
    </Page>
  );
}

export function Contact() {
  return (
    <Page title="Contact">
      <p>
        The easiest way to reach me is by email at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. I read
        every message.
      </p>
      <ul>
        <li>
          <a href={`mailto:${CONTACT_EMAIL}?subject=Grapher%20Website%20-%20Bug/Issue`}>Report a bug</a>: tell me which page you were on, what you entered, and what you expected to see.
        </li>
        <li>
          <a href={`mailto:${CONTACT_EMAIL}?subject=Grapher%20Website%20-%20Feature%20Request`}>Request a feature</a>: describe what you are trying to do.
        </li>
        <li>
          <a href={`mailto:${CONTACT_EMAIL}?subject=Grapher%20Website%20-%20Question`}>Ask a question</a> about the math or how a tool works.
        </li>
      </ul>
      <p>
        Please do not send passwords or private data. The tools do not need any, and I will never ask for it.
      </p>
    </Page>
  );
}

const ARTICLES = [
  {
    slug: 'normal-distribution',
    title: 'What Is a Normal Distribution?',
    summary: 'The bell curve, what the mean and standard deviation control, and the 68-95-99.7 rule.',
    tool: { to: '/graph-mean-stdev', label: 'Plot a normal distribution' },
    body: (
      <>
        <p>
          A normal distribution, also called a Gaussian distribution or bell curve, describes how many real
          measurements spread out around an average. Heights of adults, errors in a scale, and test scores
          often look roughly normal: most values sit near the middle, and values far from the middle become
          rarer the farther out you go.
        </p>
        <h3>Two numbers define the curve</h3>
        <p>
          Every normal curve is fully described by its mean and its standard deviation. The mean (written
          μ) is the center of the curve, where the peak is. Changing the mean slides the whole curve left or
          right without changing its shape. The standard deviation (written σ) controls the spread. A small
          standard deviation gives a tall, narrow curve. A large one gives a short, wide curve. The curve is
          always symmetric, so the mean, median and mode all sit at the same point.
        </p>
        <h3>The 68-95-99.7 rule</h3>
        <p>For any normal distribution:</p>
        <ul>
          <li>About 68% of values fall within 1 standard deviation of the mean.</li>
          <li>About 95% fall within 2 standard deviations.</li>
          <li>About 99.7% fall within 3 standard deviations.</li>
        </ul>
        <p>
          For example, if exam scores have a mean of 70 and a standard deviation of 10, about 68% of students
          score between 60 and 80, and about 95% score between 50 and 90. A score of 100 is three standard
          deviations above the mean, which is rare: roughly 1 in 740 students would score that high or higher.
        </p>
        <h3>Area under the curve is probability</h3>
        <p>
          The total area under the curve is 1. The area between two values is the probability that a random
          observation lands in that range. This is why the curve is described by a density: the height at a
          single point is not a probability, but the area over a range is. The{' '}
          <Link to="/calc-thres-percent">thresholds and percentages calculator</Link> does this area calculation for
          you.
        </p>
        <h3>When the normal model does not fit</h3>
        <p>
          Not everything is normal. Income is heavily skewed, waiting times are usually skewed, and counts of
          rare events follow other distributions. Data with strong outliers or two separate peaks is also a
          poor match. A quick way to check is to plot your data and see whether it looks like a symmetric bell.
          You can paste raw values into the <Link to="/graph-data">copy and paste plotter</Link> and compare them
          against the fitted normal curve.
        </p>
        <h3>Why plot several curves together</h3>
        <p>
          Putting two or more normal curves on one axis shows at a glance how much two groups overlap. Groups
          whose means differ by much more than their spread barely overlap and are clearly different. Groups
          with nearly the same mean and heavy overlap are hard to tell apart. That overlap is exactly what a
          t-test tries to put a number on.
        </p>
      </>
    ),
  },
  {
    slug: 'mean-and-standard-deviation',
    title: 'Mean and Standard Deviation: Sample vs Population',
    summary: 'How to compute both, and when to divide by n versus n minus 1.',
    tool: { to: '/calc-mean-stdev', label: 'Calculate mean and standard deviation' },
    body: (
      <>
        <p>
          The mean and standard deviation summarize a dataset in two numbers: where the middle is, and how
          spread out the values are. The only tricky part is that there are two versions of the standard
          deviation, and picking the right one matters.
        </p>
        <h3>The mean</h3>
        <p>
          Add all the values and divide by how many there are. For the values 4, 8, 6, 5 and 7 the sum is 30
          and there are 5 values, so the mean is 6.
        </p>
        <h3>The standard deviation</h3>
        <p>The standard deviation measures the typical distance of the values from the mean. The steps are:</p>
        <ol>
          <li>Subtract the mean from each value.</li>
          <li>Square each difference, so negatives do not cancel positives.</li>
          <li>Add the squared differences together.</li>
          <li>Divide by n (population) or by n − 1 (sample).</li>
          <li>Take the square root.</li>
        </ol>
        <p>
          For 4, 8, 6, 5, 7 with mean 6, the differences are −2, 2, 0, −1, 1. The squares are 4, 4, 0, 1, 1, which
          add to 10. Dividing by 5 gives a variance of 2 and a population standard deviation of about 1.414.
          Dividing by 4 gives a variance of 2.5 and a sample standard deviation of about 1.581.
        </p>
        <h3>Population or sample?</h3>
        <p>
          Use the population version when your data is every member of the group you care about, such as the
          scores of all 30 students in one class when you only want to describe that class. Use the sample
          version when your data is a subset used to estimate a larger group, such as measuring 30 students to
          learn about all students in the school.
        </p>
        <p>
          The sample version divides by n − 1 because values in a sample sit closer to their own sample mean
          than to the true mean of the whole group. Dividing by n would systematically underestimate the true
          spread, and using n − 1 corrects for that. This adjustment is called Bessel's correction. With large
          datasets the two answers are almost the same. With small datasets they can differ noticeably.
        </p>
        <h3>Things to watch for</h3>
        <ul>
          <li>A sample standard deviation needs at least two values. With one value there is no spread to measure.</li>
          <li>Outliers pull the standard deviation up strongly because the differences are squared. Check for them with the <Link to="/elim-outliers">outlier tool</Link>.</li>
          <li>The standard deviation has the same units as your data, while the variance has squared units.</li>
        </ul>
        <p>
          The <Link to="/calc-mean-stdev">calculator</Link> lets you switch between sample and population, so you can see
          how much the choice changes your result.
        </p>
      </>
    ),
  },
  {
    slug: 'z-scores',
    title: 'How to Read a Z-Score',
    summary: 'Turning any value into a number of standard deviations, and then into a probability.',
    tool: { to: '/calc-thres-percent', label: 'Find thresholds and percentages' },
    body: (
      <>
        <p>
          A z-score says how many standard deviations a value is above or below the mean. It lets you compare
          values from different distributions on the same scale, and it connects any normal distribution to
          the standard normal curve, which has a mean of 0 and a standard deviation of 1.
        </p>
        <h3>The formula</h3>
        <p>
          z = (x − μ) / σ, where x is your value, μ is the mean and σ is the standard deviation. A z of 0 means
          the value equals the mean. A z of +2 means two standard deviations above the mean, and −1.5 means one
          and a half standard deviations below.
        </p>
        <h3>An example</h3>
        <p>
          Suppose a test has a mean of 72 and a standard deviation of 8, and you scored 88. Then z = (88 − 72) / 8 = 2.
          You are two standard deviations above the average. Using the normal curve, about 97.7% of scores are
          below a z of 2, so you scored higher than roughly 97.7% of people and about 2.3% scored higher than you.
        </p>
        <h3>Comparing across tests</h3>
        <p>
          Say you got 88 on a test with mean 72 and standard deviation 8 (z = 2), and 640 on a different test
          with mean 560 and standard deviation 100 (z = 0.8). The raw numbers cannot be compared directly, but the
          z-scores can. Your performance was stronger on the first test.
        </p>
        <h3>From z-score to probability</h3>
        <p>
          The standard normal cumulative distribution function (CDF) gives the probability of a value being
          below a given z. Some useful reference points are z = 1 (84.1% below), z = 1.645 (95% below), z = 1.96
          (97.5% below) and z = 2.576 (99.5% below). The 1.96 value is where the familiar 95% interval comes
          from, since 2.5% of the curve lies beyond each end.
        </p>
        <h3>Working backwards</h3>
        <p>
          You can also start with a probability and find the value. If you want the score that marks the top
          10% of a distribution, find the z with 90% of the area below it (about 1.2816) and convert it back
          with x = μ + zσ. The <Link to="/calc-thres-percent">thresholds and percentages calculator</Link> does both
          directions: it finds the probability for a range you choose, or the range that holds a percentage
          you choose.
        </p>
        <h3>A caution</h3>
        <p>
          Z-scores turn into accurate probabilities only if the data is approximately normal. For heavily
          skewed data the percentages above will be off, even though the z-score itself is still a valid
          measure of distance from the mean.
        </p>
      </>
    ),
  },
  {
    slug: 't-tests',
    title: 'T-Tests Explained: Comparing Two Groups',
    summary: "Welch's t-test, paired t-tests, degrees of freedom and how to read a p-value.",
    tool: { to: '/ttest-matrix', label: 'Run a t-test matrix' },
    body: (
      <>
        <p>
          A t-test answers a common question: are the averages of two groups different, or could the gap just
          be random noise from sampling? You get a p-value, which helps you decide whether the difference is
          likely to be real.
        </p>
        <h3>Independent groups: Welch's t-test</h3>
        <p>
          When the two groups are unrelated (for example, two different classes), the usual choice is
          Welch's t-test. It compares the two means and does not assume the groups have equal variances, which
          makes it safer than the older equal-variance version. The statistic is:
        </p>
        <p>
          t = (mean A − mean B) / √(sA²/nA + sB²/nB)
        </p>
        <p>
          Here s is the sample standard deviation and n is the number of values in each group. The bottom of
          the fraction is the standard error of the difference: how much the difference in means would bounce
          around from sample to sample.
        </p>
        <h3>Degrees of freedom</h3>
        <p>
          The t distribution depends on degrees of freedom, which for Welch's test are estimated with the
          Welch-Satterthwaite formula. The result is usually not a whole number, and it falls between the
          smaller group's n − 1 and the total n − 2. Larger samples give more degrees of freedom and a t
          distribution closer to the normal curve.
        </p>
        <h3>Paired groups</h3>
        <p>
          When each value in one group is matched with a value in the other (the same people before and after
          a treatment, for instance), use a paired t-test. It takes the difference within each pair and tests
          whether the average difference is zero. Pairing removes variation between individuals, so it can
          detect smaller changes. It needs equal numbers of values in both groups, in matching order.
        </p>
        <h3>Reading the p-value</h3>
        <p>
          The p-value is the probability of seeing a difference at least this large if the true means were
          actually equal. A small p-value (commonly below 0.05) suggests the difference is unlikely to be
          chance alone. A p-value is not the probability that your hypothesis is true, and it says nothing
          about how large or important the difference is. A tiny difference in a huge sample can be
          significant without mattering in practice.
        </p>
        <h3>A quick example</h3>
        <p>
          Group A has mean 52, standard deviation 6 and 20 values. Group B has mean 47, standard deviation 7 and
          20 values. The difference is 5, the standard error is √(1.8 + 2.45) ≈ 2.06, so t ≈ 2.43 with roughly 37
          degrees of freedom. The two-sided p-value is about 0.02, which would usually be called significant.
        </p>
        <h3>Assumptions to check</h3>
        <ul>
          <li>Values within each group should be independent of each other.</li>
          <li>Each group should be roughly normal, or the groups should be large enough (around 30 or more) for the averages to behave normally.</li>
          <li>Outliers can distort the result. Consider checking with the <Link to="/elim-outliers">outlier tool</Link>.</li>
        </ul>
        <p>
          The <Link to="/ttest-matrix">t-test matrix</Link> runs this test between every pair of datasets you enter, so you
          can compare many groups at once. Remember that testing many pairs raises the chance of a false
          positive somewhere in the table.
        </p>
      </>
    ),
  },
  {
    slug: 'outliers-and-grubbs-test',
    title: "Finding Outliers with Grubbs' Test",
    summary: 'How outliers are detected, why one is removed at a time, and when not to remove them.',
    tool: { to: '/elim-outliers', label: 'Find outliers in a dataset' },
    body: (
      <>
        <p>
          An outlier is a value that sits unusually far from the rest of the data. It may be a typing mistake,
          a faulty measurement, or a genuine but rare event. Outliers matter because they pull the mean and
          inflate the standard deviation, which in turn affects every test built on those numbers.
        </p>
        <h3>The simple rule: z-scores</h3>
        <p>
          One quick method flags values more than a chosen number of standard deviations from the mean, often 2
          or 3. It is easy to understand, but it has a weakness: an extreme outlier increases the standard
          deviation itself, which can hide how extreme it is. With small datasets, a z-score cannot even get
          very large (the maximum possible is limited by n).
        </p>
        <h3>Grubbs' test</h3>
        <p>
          Grubbs' test is a formal test for a single outlier in data that is roughly normal. It computes
          G = max |x − mean| / s, the largest z-score using the sample standard deviation, and compares it to a
          critical value that depends on the sample size and the confidence level you pick. The critical value
          comes from the t distribution, so the test accounts for small samples properly. If G is larger than
          the critical value, the most extreme point is declared an outlier at that confidence.
        </p>
        <h3>One at a time</h3>
        <p>
          The test is designed to look for one outlier. When you want to remove several, you repeat it: test,
          remove only the single most extreme point if it is significant, recompute the mean and standard
          deviation, and test again. Stop when no value is flagged. Removing every flagged point at once is
          a mistake, because points that look extreme only because of an even more extreme neighbor would be
          thrown out as well. The <Link to="/elim-outliers">outlier tool</Link> works this way.
        </p>
        <h3>Should you remove outliers?</h3>
        <p>
          Not automatically. Remove a value when you have a reason to believe it is an error, such as a
          sensor glitch or a data entry slip. If the value is real, removing it changes your conclusions and
          should be reported. Many results are more honest when you show the analysis both with and without
          the outliers. Never remove points just because they spoil the result you were hoping for.
        </p>
        <h3>Limits of the method</h3>
        <ul>
          <li>It assumes the underlying data is approximately normal. On skewed data it may flag legitimate values.</li>
          <li>It needs at least three values, and works best with a dozen or more.</li>
          <li>A higher confidence level makes the test stricter, so fewer points are flagged.</li>
        </ul>
        <p>
          After cleaning a dataset, you can recompute its <Link to="/calc-mean-stdev">mean and standard deviation</Link> and
          plot the before and after versions together to see how much the outliers mattered.
        </p>
      </>
    ),
  },
];

export function LearnIndex() {
  return (
    <Page title="Learn">
      <p>
        Short guides to the statistics behind each tool. They are written for students and anyone who needs
        a quick refresher, with worked examples.
      </p>
      <ul className="learn-list">
        {ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link to={`/learn/${a.slug}`}><strong>{a.title}</strong></Link>
            <br />
            <span>{a.summary}</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function Article() {
  const { slug } = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);
  usePageTitle(
    article
      ? `${article.title} | Multiple Normal Distributions Grapher`
      : 'Page not found | Multiple Normal Distributions Grapher'
  );
  if (!article) {
    return (
      <div className="homepage-container">
        <div className="content-page">
          <h2>Page not found</h2>
          <p><Link to="/learn">Back to the guides</Link></p>
        </div>
      </div>
    );
  }
  return (
    <div className="homepage-container">
      <div className="content-page">
        <p><Link to="/learn">&larr; All guides</Link></p>
        <h2>{article.title}</h2>
        {article.body}
        <p>
          <strong>Try it:</strong> <Link to={article.tool.to}>{article.tool.label}</Link>
        </p>
      </div>
    </div>
  );
}

export const ARTICLE_SLUGS = ARTICLES.map((a) => a.slug);
