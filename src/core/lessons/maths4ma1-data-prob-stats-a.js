/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: Statistics (6.1-6.2). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskMaths4ma1Parts = root.OnTaskMaths4ma1Parts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskMaths4ma1Parts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'data-charts-tables', sec: 'probability', sp: '6.1', diff: 'foundation', higherOnly: false, rich: false,
      title: 'Charts, tables and interpreting data',
      summary: 'Read and construct bar charts, pie charts, pictograms and two-way tables, and answer questions from the data.',
      teach: 'A statistical chart must have a clear title, labelled axes or a key, and sensible scales. In a bar chart the bars have gaps and the height shows frequency. In a pie chart the angle of each sector is proportional to its frequency: angle = frequency / total × 360°. A pictogram uses a key where one symbol stands for a number of items, so a half symbol means half that number. A two-way table sorts data by two categories; read the total row and total column to check that every item has been counted once. Always state the units and compare like with like when you answer a question about a chart.',
      examples: [
        'A pie chart shows 90 students: 30 walk, 24 cycle and the rest take the bus. Step 1 find the bus count: 90 - 30 - 24 = 36. Step 2 angle for walk = 30/90 × 360° = 120°. Step 3 angle for bus = 36/90 × 360° = 144°. Check: 120° + 96° + 144° = 360°.',
        'A pictogram key says one circle = 8 books. A row shows 3 whole circles and one half circle. Step 1 3 whole circles = 3 × 8 = 24 books. Step 2 half a circle = 4 books. Step 3 total = 24 + 4 = 28 books.',
        'A two-way table of 50 students shows 18 girls play a sport and 12 boys play a sport. There are 26 girls in total. Step 1 girls who do not play = 26 - 18 = 8. Step 2 total who play = 18 + 12 = 30. Step 3 total who do not play = 50 - 30 = 20.'
      ],
      terms: [
        ['frequency', 'The number of times a value or category occurs in the data.'],
        ['pie chart', 'A circle chart where each sector angle is proportional to its frequency: frequency / total × 360°.'],
        ['pictogram', 'A chart using symbols; a key states what one symbol represents.'],
        ['two-way table', 'A table that classifies data by two categories, with totals in the margins.']
      ],
      facts: [
        ['A pie chart represents 200 people. How many people does a sector of 36° represent?', '20;20 people', '36/360 × 200 = 20 people.', 'Find the fraction of the circle: 36/360.'],
        ['In a pictogram, one symbol = 15 cars. What does 2.5 symbols represent?', '37.5;37.5 cars', '2.5 × 15 = 37.5 cars.', 'Multiply 2.5 by the value of one symbol.'],
        ['A pie chart shows 45° for walking out of 240 students. How many students walk?', '30;30 students', '45/360 × 240 = 30 students.', '45° is one eighth of a full turn.'],
        ['A two-way table shows 14 boys and 12 girls play sport out of 30 boys and 25 girls. How many girls do not play sport?', '13;13 girls', '25 - 12 = 13 girls.', 'Subtract the girls who play from the total girls.']
      ],
      calcs: [
        ['A pie chart represents 360 students. A sector has angle 72°. How many students does the sector represent?', 72, '72/360 × 360 = 72 students.', 0.001, '72', 'Multiply the fraction of the circle by the total.'],
        ['In a pictogram one star = 12 points. A pupil has 4.5 stars. How many points is that?', 54, '4.5 × 12 = 54 points.', 0.001, '54', 'Multiply 4.5 by 12.']
      ],
      choice: ['A pie chart represents 180 people. What angle represents 45 people?', ['45°', '90°', '60°', '180°'], 1, '45/180 × 360° = 0.25 × 360° = 90°.', 'Find 45 out of 180 as a fraction of a full turn.'],
      written: {
        p: 'A pie chart shows the favourite sport of 120 students: 48 football, 30 tennis and the rest swimming. Calculate the pie chart angle for swimming and explain each step.',
        kp: [
          ['finds the number who swim', ['120 - 48 - 30 = 42', '42 swimmers', '42 students', '42']],
          ['uses angle = frequency / total × 360', ['42/120 × 360', '360 × 42/120', '42 ÷ 120 × 360', 'frequency / total × 360', '42/120']],
          ['gives the angle 126°', ['126°', '126 degrees', '126']]
        ],
        min: 2,
        model: 'The number who swim is 120 - 48 - 30 = 42. The angle is 42/120 × 360° = 126°. So swimming is represented by a 126° sector.',
        w: 'There are 42 swimmers out of 120, and each person is worth 360/120 = 3°, so 42 × 3 = 126°.',
        h: 'First find the number of swimmers, then use frequency/total × 360°.'
      }
    },
    {
      id: 'stem-leaf-scatter-correlation', sec: 'probability', sp: '6.1', diff: 'core', higherOnly: false, rich: false,
      title: 'Stem-and-leaf diagrams and scatter graphs',
      summary: 'Read and draw stem-and-leaf diagrams, describe correlation and use a line of best fit carefully.',
      teach: 'A stem-and-leaf diagram keeps every data value: the stem is the leading digit(s) and the leaf is the final digit. A key such as 3 | 2 = 32 is essential. The leaves are ordered, so it is easy to find the median and range. A scatter graph plots paired data as points. Positive correlation means both variables tend to increase together; negative correlation means one tends to decrease as the other increases; no correlation means no clear pattern. A line of best fit passes through the middle of the points and is used to estimate values. Interpolation is estimating inside the data range and is usually reliable; extrapolation is estimating outside the range and is less reliable.',
      examples: [
        'The stem-and-leaf diagram has stems 1, 2, 3 with leaves 4, 7, 7 | 1, 3, 6, 8 | 0, 5. Key 1 | 4 = 14. Step 1 list the values: 14, 17, 17, 21, 23, 26, 28, 30, 35. Step 2 median is the 5th value = 23. Step 3 range = 35 - 14 = 21.',
        'A scatter graph of revision time against test score has points rising from left to right. Step 1 identify a positive correlation. Step 2 a line of best fit has about half the points above and half below. Step 3 predicting a score for a time inside the plotted range is interpolation; predicting for a time much larger than any plotted is extrapolation and less reliable.',
        'On a scatter graph, the line of best fit passes through (2, 40) and (6, 60). Step 1 gradient = (60 - 40)/(6 - 2) = 5. Step 2 intercept: 40 = 5 × 2 + c gives c = 30. Step 3 line is y = 5x + 30; at x = 5, y = 55.'
      ],
      terms: [
        ['stem-and-leaf diagram', 'A way of displaying data where a stem holds the leading digits and leaves hold the final digits, keeping all values.'],
        ['correlation', 'The direction and strength of the relationship between two variables on a scatter graph.'],
        ['line of best fit', 'A straight line drawn through the middle of a scatter graph to model the relationship and make estimates.'],
        ['extrapolation', 'Using a line of best fit to estimate a value outside the range of the plotted data; it is less reliable than interpolation.']
      ],
      facts: [
        ['In a stem-and-leaf diagram with key 2 | 5 = 25, what value does 4 | 1 represent?', '41', 'The stem is 4 and the leaf is 1, so the value is 41.', 'Read the stem as tens and the leaf as units.'],
        ['What type of correlation has points sloping downwards from left to right?', 'negative;negative correlation', 'As the x-values increase, the y-values decrease, so the correlation is negative.', 'Downwards means negative.'],
        ['A scatter graph has data only for x from 0 to 10. Is predicting y at x = 25 interpolation or extrapolation?', 'extrapolation;extrapolating', 'x = 25 lies outside the plotted range 0 to 10, so it is extrapolation.', 'Outside the data range is extrapolation.'],
        ['On a line of best fit, is interpolation more or less reliable than extrapolation?', 'more reliable;more', 'Interpolation lies inside the known data range, so it is usually more reliable.', 'Interpolation is inside the data range.']
      ],
      calcs: [
        ['A stem-and-leaf diagram has values 12, 15, 18, 21, 24, 29. What is the range?', 17, 'Range = largest - smallest = 29 - 12 = 17.', 0.001, '17', 'Subtract the smallest value from the largest.'],
        ['A line of best fit passes through (1, 8) and (5, 20). What is its gradient?', 3, 'Gradient = (20 - 8)/(5 - 1) = 12/4 = 3.', 0.001, '3', 'Use change in y divided by change in x.']
      ],
      choice: ['Which statement about extrapolation is correct?', ['It is always more reliable than interpolation', 'It estimates outside the plotted data range and is less reliable', 'It can only be used on stem-and-leaf diagrams', 'It means finding the median'], 1, 'Extrapolation estimates outside the range of data and is less reliable than interpolation.', 'Think about where the estimate lies compared with the data.'],
      written: {
        p: 'A scatter graph shows the number of hours revised and the test score for 10 students. Describe what positive correlation means in this context and explain why a line of best fit should not be used to predict a score for 100 hours of revision.',
        kp: [
          ['positive correlation means score tends to increase with hours', ['as hours increase', 'score tends to increase', 'both increase', 'positive correlation', 'higher hours', 'higher score']],
          ['line of best fit shows the trend', ['line of best fit', 'trend', 'middle of the points']],
          ['100 hours is outside the data range', ['outside', 'beyond', 'extrapolation', 'range of the data', 'much larger']],
          ['extrapolation is unreliable', ['unreliable', 'less reliable', 'not reliable', 'cannot be sure']]
        ],
        min: 2,
        model: 'Positive correlation means that as revision hours increase, test scores tend to increase. The line of best fit shows this trend. 100 hours is far outside the range of the data, so predicting there is extrapolation and is unreliable.',
        w: 'Positive correlation links an increase in one variable with an increase in the other; outside the data range a line of best fit is being extrapolated.',
        h: 'Mention both variables, the trend, and that 100 hours is outside the plotted range.'
      }
    },
    {
      id: 'histograms-frequency-density', sec: 'probability', sp: '6.1', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Histograms and frequency density',
      summary: 'Draw and read histograms with unequal class widths using frequency density = frequency / class width.',
      teach: 'A histogram is used for continuous data grouped into classes. When class widths are unequal, the height of each bar is the frequency density, not the frequency. Frequency density = frequency ÷ class width. Class width = upper class boundary - lower class boundary, taking care with the rounded endpoints; for example 10 ≤ x < 20 has width 10. The area of each bar is proportional to frequency: area = frequency density × class width = frequency. To find a frequency from a histogram, multiply the height by the class width. Always check whether the vertical axis is labelled frequency density or frequency before reading values.',
      examples: [
        'A class 10 ≤ x < 20 has frequency 24. Step 1 class width = 20 - 10 = 10. Step 2 frequency density = 24 ÷ 10 = 2.4. The bar height is 2.4.',
        'A histogram bar has height 3.5 and covers 20 ≤ x < 35. Step 1 class width = 35 - 20 = 15. Step 2 frequency = frequency density × class width = 3.5 × 15 = 52.5, so the group has 52 or 53 items (or the frequency is 52.5 if the data are scaled).',
        'A histogram has bars: 0-10 frequency density 2, 10-30 frequency density 1.5, 30-40 frequency density 4. Step 1 frequencies: 2 × 10 = 20, 1.5 × 20 = 30, 4 × 10 = 40. Step 2 total = 20 + 30 + 40 = 90.'
      ],
      terms: [
        ['histogram', 'A chart for continuous grouped data where the area of each bar represents frequency.'],
        ['frequency density', 'Frequency divided by class width; this is the height of a bar in a histogram.'],
        ['class width', 'The difference between the upper and lower boundary of a group.'],
        ['continuous data', 'Data that can take any value in a range, such as height or time, rather than separate categories.']
      ],
      facts: [
        ['A class has width 8 and frequency 20. What is its frequency density?', '2.5', 'Frequency density = 20 ÷ 8 = 2.5.', 'Divide frequency by class width.'],
        ['A histogram bar has frequency density 4 and class width 12. What is its frequency?', '48', 'Frequency = 4 × 12 = 48.', 'Multiply height by width.'],
        ['What does the area of a bar in a histogram represent?', 'frequency', 'Area = frequency density × class width = frequency.', 'Area equals frequency.'],
        ['For the class 15 ≤ x < 25, what is the class width?', '10', '25 - 15 = 10.', 'Subtract the lower boundary from the upper boundary.']
      ],
      calcs: [
        ['The class 20 ≤ x < 32 has frequency 36. What is the frequency density?', 3, 'Width = 32 - 20 = 12; frequency density = 36 ÷ 12 = 3.', 0.001, '3', 'Divide 36 by the class width 12.'],
        ['A histogram bar has frequency density 2.5 and class width 14. What frequency does it represent?', 35, 'Frequency = 2.5 × 14 = 35.', 0.001, '35', 'Multiply frequency density by class width.']
      ],
      choice: ['The class 30 ≤ x < 50 has frequency 45. What is the frequency density?', ['45', '2.25', '0.44', '1.5'], 1, 'Class width = 20, so frequency density = 45 ÷ 20 = 2.25.', 'Remember to divide by the class width, not the frequency.'],
      written: {
        p: 'A histogram has two bars: 0 ≤ x < 20 with height 1.5, and 20 ≤ x < 40 with height 3.5. Work out the total frequency and explain why the second bar is taller even though its class width is the same.',
        kp: [
          ['finds frequency of first bar', ['1.5 × 20 = 30', 'first frequency 30', '30']],
          ['finds frequency of second bar', ['3.5 × 20 = 70', 'second frequency 70', '70']],
          ['adds to total 100', ['100', '30 + 70']],
          ['explains taller bar means higher frequency density and more frequency', ['greater frequency density', 'higher frequency density', 'more items', 'higher frequency', 'more frequent', 'same width so height shows frequency']]
        ],
        min: 3,
        model: 'First bar: 1.5 × 20 = 30. Second bar: 3.5 × 20 = 70. Total = 30 + 70 = 100. The second bar is taller because it has a higher frequency density; with the same class width, that means more items in the second class.',
        w: 'Frequency = frequency density × class width. Both classes have width 20, so the higher frequency density gives the larger frequency.',
        h: 'Use frequency = height × width for each bar, then comment on frequency density.'
      }
    },
    {
      id: 'cumulative-frequency-curves', sec: 'probability', sp: '6.1', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Cumulative frequency curves',
      summary: 'Plot and read cumulative frequency curves to estimate median, quartiles, percentiles and counts.',
      teach: 'Cumulative frequency is a running total of frequencies up to each upper class boundary. Plot cumulative frequency on the vertical axis against the upper boundary on the horizontal axis, join with a smooth curve and start from the lowest possible value. The total number of items is the highest point on the curve. To estimate the median, find n/2 on the cumulative frequency axis, read across to the curve and down to the data axis. The lower quartile Q1 is at n/4 and the upper quartile Q3 is at 3n/4. The interquartile range is IQR = Q3 - Q1. The pth percentile is at p% of n on the cumulative frequency axis. These are estimates because the curve is a smoothed picture of grouped data.',
      examples: [
        'A cumulative frequency curve has total frequency 60. Step 1 median position = 60/2 = 30. Step 2 read across from 30 to the curve and down; suppose the value is 24. Step 3 Q1 at 60/4 = 15 gives 18, Q3 at 45 gives 31. Step 4 IQR = 31 - 18 = 13.',
        'Total frequency is 80. Step 1 25% of 80 = 20, so the lower quartile is read at cumulative frequency 20. Step 2 75% is 60, so the upper quartile is read at 60. Step 3 if those readings are 12 and 27, the IQR is 27 - 12 = 15.',
        'For a total of 50, the 90th percentile is at 0.9 × 50 = 45 on the cumulative frequency axis. Step 1 locate 45 on the vertical axis. Step 2 read across to the curve, then down to the data axis, say 38. So 90% of values are at most 38.'
      ],
      terms: [
        ['cumulative frequency', 'A running total of frequencies up to each class boundary.'],
        ['lower quartile', 'The value one quarter of the way through the ordered data, at cumulative frequency n/4.'],
        ['interquartile range', 'The difference between the upper and lower quartiles, Q3 - Q1; it measures the spread of the middle half of the data.'],
        ['percentile', 'A value below which a given percentage of the data lies, for example the 90th percentile has 90% of values below it.']
      ],
      facts: [
        ['A cumulative frequency curve has total frequency 80. At what cumulative frequency is the median?', '40', 'Median position = 80/2 = 40.', 'Half the total frequency.'],
        ['A cumulative frequency curve has total frequency 60. At what cumulative frequency is the lower quartile?', '15', 'Lower quartile position = 60/4 = 15.', 'One quarter of the total.'],
        ['For total frequency 100, what is the cumulative frequency for the 90th percentile?', '90', '90% of 100 = 90.', 'Find 90% of the total frequency.'],
        ['If Q1 = 14 and Q3 = 29, what is the interquartile range?', '15', 'IQR = 29 - 14 = 15.', 'Subtract Q1 from Q3.']
      ],
      calcs: [
        ['A cumulative frequency curve has total 72. At what cumulative frequency is the upper quartile?', 54, '3/4 × 72 = 54.', 0.001, '54', 'Find three quarters of the total frequency.'],
        ['From a cumulative frequency curve, Q1 = 18 and Q3 = 37. What is the IQR?', 19, 'IQR = 37 - 18 = 19.', 0.001, '19', 'Subtract the lower quartile from the upper quartile.']
      ],
      choice: ['A cumulative frequency curve has total frequency 120. The median is read at cumulative frequency:', ['30', '60', '90', '120'], 1, 'Median position = 120/2 = 60.', 'Half of 120.'],
      written: {
        p: 'A cumulative frequency curve represents the masses of 64 parcels. Explain how to estimate the median and the interquartile range from the curve. The median reading is 22 kg, Q1 is 16 kg and Q3 is 29 kg; calculate the IQR.',
        kp: [
          ['median at cumulative frequency 32', ['64/2', 'half of 64', '32', 'cumulative frequency 32']],
          ['Q1 at 16 and Q3 at 48', ['64/4 = 16', '16 and 48', 'three quarters', '48', 'quarter of 64']],
          ['IQR calculation 29 - 16 = 13 kg', ['29 - 16 = 13', '13 kg', '13']],
          ['explains reading across to curve then down', ['read across', 'read down', 'curve', 'vertical axis', 'horizontal axis']]
        ],
        min: 3,
        model: 'The median is found at cumulative frequency 64/2 = 32: read across to the curve and down to the mass axis, giving 22 kg. Q1 is at 64/4 = 16 on the curve (16 kg) and Q3 at 3/4 × 64 = 48 (29 kg). The IQR is 29 - 16 = 13 kg.',
        w: 'Use n/2 for the median and n/4 and 3n/4 for the quartiles, reading the value axis for each.',
        h: 'State the cumulative frequency positions first, then subtract Q1 from Q3.'
      }
    },
    {
      id: 'averages-mean-median-mode', sec: 'probability', sp: '6.2', diff: 'foundation', higherOnly: false, rich: false,
      title: 'Averages: mean, median and mode',
      summary: 'Calculate and compare the mean, median and mode, and choose the most suitable average for a data set.',
      teach: 'The mean is the total of the values divided by how many values there are: mean = sum ÷ count. The median is the middle value when the data are put in order; for an even number of values it is the mean of the two middle values. The mode is the value that occurs most often; there can be no mode or more than one mode. The range is largest minus smallest and measures spread, not average. The mean uses every value but is pulled by extreme values (outliers). The median is not affected by extremes and is better for skewed data. The mode is used for categories or the most common item, such as shoe size.',
      examples: [
        'Find the mean of 4, 9, 7, 12, 8. Step 1 total = 4 + 9 + 7 + 12 + 8 = 40. Step 2 there are 5 values, so mean = 40 ÷ 5 = 8.',
        'Find the median of 12, 4, 9, 7, 15, 8. Step 1 order the values: 4, 7, 8, 9, 12, 15. Step 2 there are 6 values, so the median is the mean of the 3rd and 4th: (8 + 9) ÷ 2 = 8.5.',
        'Find the mode of 2, 5, 5, 7, 9, 5, 2. The value 5 occurs three times, more than any other value, so the mode is 5.'
      ],
      terms: [
        ['mean', 'The sum of all values divided by the number of values.'],
        ['median', 'The middle value of an ordered data set, or the mean of the two middle values.'],
        ['mode', 'The value that occurs most frequently in a data set.'],
        ['range', 'The difference between the largest and smallest values; a measure of spread.']
      ],
      facts: [
        ['Find the mean of 6, 10, 14 and 18.', '12', '(6 + 10 + 14 + 18) ÷ 4 = 48 ÷ 4 = 12.', 'Add the values and divide by 4.'],
        ['Find the median of 3, 9, 4, 7, 11.', '7', 'Ordered: 3, 4, 7, 9, 11; the middle value is 7.', 'Put the values in order first.'],
        ['Find the mode of 8, 4, 8, 6, 8, 2.', '8', '8 occurs three times, more than any other value.', 'Look for the most frequent value.'],
        ['Find the range of 14, 8, 21, 5, 17.', '16', 'Range = 21 - 5 = 16.', 'Largest minus smallest.']
      ],
      calcs: [
        ['Find the mean of 7, 12, 15, 8 and 18.', 12, 'Sum = 7 + 12 + 15 + 8 + 18 = 60; 60 ÷ 5 = 12.', 0.001, '12', 'Add the five values, then divide by 5.'],
        ['Find the median of 11, 4, 9, 15, 2, 7.', 8, 'Ordered: 2, 4, 7, 9, 11, 15; median = (7 + 9)/2 = 8.', 0.001, '8', 'Order the values and average the two middle ones.']
      ],
      choice: ['Which average is most affected by one very large outlier?', ['Mode', 'Median', 'Mean', 'Range'], 2, 'The mean uses every value in the sum, so one very large value pulls it up strongly.', 'Which average includes every value in its calculation?'],
      written: {
        p: 'The shoe sizes of 8 students are 5, 6, 6, 7, 8, 6, 9, 5. Find the mean, median and mode, and state which average best describes the typical shoe size.',
        kp: [
          ['mean is 6.5', ['6.5', '52 ÷ 8', '52/8']],
          ['median is 6', ['median = 6', 'median 6', 'middle', '6']],
          ['mode is 6', ['mode = 6', 'mode 6', 'most frequent']],
          ['chooses mode or median with reason', ['mode', 'median', 'most common', 'typical', 'not affected by extremes']]
        ],
        min: 3,
        model: 'Total = 5 + 6 + 6 + 7 + 8 + 6 + 9 + 5 = 52, so mean = 52 ÷ 8 = 6.5. Ordered data: 5, 5, 6, 6, 6, 7, 8, 9; median = (6 + 6)/2 = 6. Mode = 6. The mode (or median) is the best typical value because 6 is the most common shoe size and shoe sizes are discrete categories.',
        w: 'Mean = total ÷ 8 = 6.5; the median is the middle value 6; the mode is the most frequent value 6.',
        h: 'Order the values for the median; count frequencies for the mode.'
      }
    },
    {
      id: 'mean-from-frequency-table', sec: 'probability', sp: '6.2', diff: 'core', higherOnly: false, rich: false,
      title: 'Mean from frequency tables',
      summary: 'Calculate the mean from ungrouped and grouped frequency tables using fx and estimate the median class.',
      teach: 'For a frequency table, multiply each value (or class midpoint) by its frequency to get fx, add these to find Σfx, then divide by the total frequency Σf: mean = Σfx / Σf. For grouped data the exact values are unknown, so use the midpoint of each class; the result is an estimate of the mean. The midpoint of a ≤ x < b is (a + b)/2. The modal class is the class with the highest frequency. When comparing means from grouped data, remember they are estimates based on midpoints. Always show Σf and Σfx clearly and check the mean lies within the range of the data.',
      examples: [
        'Values 1, 2, 3 with frequencies 4, 7, 9. Step 1 Σf = 4 + 7 + 9 = 20. Step 2 Σfx = 1×4 + 2×7 + 3×9 = 4 + 14 + 27 = 45. Step 3 mean = 45 ÷ 20 = 2.25.',
        'Classes 0 ≤ x < 10 (f = 5), 10 ≤ x < 20 (f = 12), 20 ≤ x < 30 (f = 3). Step 1 midpoints 5, 15, 25. Step 2 Σf = 20 and Σfx = 5×5 + 15×12 + 25×3 = 25 + 180 + 75 = 280. Step 3 estimated mean = 280 ÷ 20 = 14. Modal class is 10 ≤ x < 20.',
        'A table has x values 0, 1, 2, 3 with frequencies 2, 5, 2, 1. Σf = 10; Σfx = 0 + 5 + 4 + 3 = 12; mean = 1.2.'
      ],
      terms: [
        ['frequency table', 'A table showing each value or class and how many times it occurs.'],
        ['class midpoint', 'The average of the lower and upper boundaries of a class, used to estimate the mean of grouped data.'],
        ['estimated mean', 'The mean calculated from class midpoints in grouped data; it is an approximation.'],
        ['modal class', 'The class with the highest frequency in grouped data.']
      ],
      facts: [
        ['In a frequency table, what does Σfx mean?', 'the sum of frequency times value;sum of fx;total of fx', 'Σfx is the sum of each value or midpoint multiplied by its frequency.', 'Σ means sum of, and fx is frequency × value.'],
        ['What is the midpoint of the class 20 ≤ x < 30?', '25', '(20 + 30) ÷ 2 = 25.', 'Average the boundaries.'],
        ['A frequency table has frequencies 4, 6 and 10. What is Σf?', '20', '4 + 6 + 10 = 20.', 'Add the frequencies.'],
        ['A grouped table has frequencies 3, 8, 5. Which is the modal class?', 'the class with frequency 8;8;second class;middle class', 'The modal class has the highest frequency, 8.', 'Pick the class with the largest frequency.']
      ],
      calcs: [
        ['A frequency table has values 2, 4, 6 with frequencies 3, 5, 2. Calculate the mean.', 3.8, 'Σf = 10; Σfx = 2×3 + 4×5 + 6×2 = 6 + 20 + 12 = 38; mean = 38 ÷ 10 = 3.8.', 0.001, '3.8', 'Multiply each value by its frequency, add, then divide by total frequency.'],
        ['Classes 10 ≤ x < 20 (f = 6) and 20 ≤ x < 30 (f = 4). Using midpoints, calculate the estimated mean.', 19, 'Midpoints 15 and 25; Σf = 10; Σfx = 15×6 + 25×4 = 90 + 100 = 190; mean = 190 ÷ 10 = 19.', 0.001, '19', 'Use midpoints 15 and 25, then divide total fx by 10.']
      ],
      choice: ['Why is the mean from a grouped frequency table an estimate?', ['The frequencies are guessed', 'Individual values are unknown so midpoints are used', 'It always ignores the largest class', 'It is the same as the median'], 1, 'Grouped data only tells us a class, so we assume every value is at the class midpoint.', 'Think about what information is lost when data are grouped.'],
      written: {
        p: 'A grouped frequency table shows 0 ≤ x < 10 (f = 4), 10 ≤ x < 20 (f = 10) and 20 ≤ x < 30 (f = 6). Estimate the mean and state the modal class.',
        kp: [
          ['uses midpoints 5, 15, 25', ['5, 15, 25', 'midpoints 5', '5 and 15 and 25', 'midpoint']],
          ['finds total frequency 20', ['4 + 10 + 6 = 20', 'Σf = 20', '20']],
          ['finds Σfx = 320', ['320', '5×4 + 15×10 + 25×6', '5 x 4 + 15 x 10 + 25 x 6']],
          ['gives estimated mean 16', ['16', '320 ÷ 20', '320/20']],
          ['states modal class 10 ≤ x < 20', ['10 ≤ x < 20', '10 < x', '10 to 20', '10-20', 'second class', 'modal class']]
        ],
        min: 3,
        model: 'The midpoints are 5, 15 and 25. Σf = 4 + 10 + 6 = 20. Σfx = 5×4 + 15×10 + 25×6 = 20 + 150 + 150 = 320. Estimated mean = 320 ÷ 20 = 16. The modal class is 10 ≤ x < 20 because it has the highest frequency, 10.',
        w: 'Grouped data use midpoints, so mean = Σfx/Σf = 320/20 = 16; the modal class is the one with frequency 10.',
        h: 'Write the midpoint next to each class, then make fx and total columns.'
      }
    },
    {
      id: 'spread-range-iqr-quartiles', sec: 'probability', sp: '6.2', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Quartiles, interquartile range and spread',
      summary: 'Find quartiles and IQR for listed data, and use range and IQR to compare consistency.',
      teach: 'Spread describes how spread out data are. The range is largest minus smallest. Quartiles split ordered data into four parts. For n values, the lower quartile Q1 is at position (n + 1)/4, the median at (n + 1)/2 and the upper quartile Q3 at 3(n + 1)/4; if a position is not a whole number, take the value between the neighbouring data values. The interquartile range is IQR = Q3 - Q1 and measures the spread of the middle 50% of the data. A small IQR means the middle half is tightly clustered, so the data are more consistent. The range is sensitive to outliers, while the IQR is not.',
      examples: [
        'For the ordered data 3, 5, 7, 8, 10, 12, 15 (n = 7): Q1 position = (7 + 1)/4 = 2, so Q1 = 5. Median position = 4, so median = 8. Q3 position = 3 × 2 = 6, so Q3 = 12. IQR = 12 - 5 = 7.',
        'For 2, 4, 6, 8, 10, 12 (n = 6): Q1 position = 7/4 = 1.75, between 2nd and 3rd values: 4 + 0.75 × (6 - 4) = 5.5. Q3 position = 5.25, between 5th and 6th: 10 + 0.25 × (12 - 10) = 10.5. IQR = 10.5 - 5.5 = 5.',
        'Class A has IQR 4 marks and class B has IQR 9 marks. Both have median 60. Class A is more consistent because its IQR is smaller, so the middle half of its marks are closer together.'
      ],
      terms: [
        ['quartile', 'A value that divides ordered data into four equal parts: Q1 lower, Q2 median, Q3 upper.'],
        ['interquartile range', 'Q3 - Q1; the spread of the middle half of the data, not affected by outliers.'],
        ['outlier', 'A value that lies far outside the main pattern of the data.'],
        ['consistent', 'Data are consistent when they are tightly clustered with little spread.'],
        ['upper quartile', 'The value three quarters of the way through ordered data, Q3.']
      ].slice(0, 4),
      facts: [
        ['For ordered data with n = 11, at what position is Q1?', '3', '(11 + 1)/4 = 3, so Q1 is the 3rd value.', 'Use position (n + 1)/4.'],
        ['If Q1 = 12 and Q3 = 25, what is the IQR?', '13', 'IQR = 25 - 12 = 13.', 'Subtract Q1 from Q3.'],
        ['Which measure of spread is affected by an outlier?', 'range;the range', 'The range uses the largest and smallest values, so an outlier changes it.', 'Which one uses only the extremes?'],
        ['Which measure of spread is smaller when data are more consistent?', 'IQR;interquartile range', 'A smaller IQR means the middle half of the data is more tightly clustered.', 'Less spread means a smaller value.']
      ],
      calcs: [
        ['Find the IQR of 4, 7, 9, 12, 15, 18, 21.', 11, 'n = 7; Q1 is 2nd value = 7; Q3 is 6th value = 18; IQR = 18 - 7 = 11.', 0.001, '11', 'Use positions (n + 1)/4 = 2 and 3(n + 1)/4 = 6.'],
        ['Find the range of 6, 11, 4, 19, 13, 8.', 15, 'Range = 19 - 4 = 15.', 0.001, '15', 'Largest minus smallest.']
      ],
      choice: ['For the ordered data 2, 4, 6, 8, 10, 12, what is the IQR?', ['6', '8', '5', '4'], 2, 'n = 6; Q1 position 1.75 gives 5.5; Q3 position 5.25 gives 10.5; IQR = 10.5 - 5.5 = 5.', 'Find Q1 and Q3 using positions (n+1)/4 and 3(n+1)/4.'],
      written: {
        p: 'Two classes sit the same test. Class A: median 62, IQR 7. Class B: median 62, IQR 14. Compare the two classes and explain what the IQR tells you.',
        kp: [
          ['both classes have the same median', ['same median', 'median 62', 'both 62', 'equal median']],
          ['class B has a larger IQR/larger spread', ['class b', 'larger iqr', 'bigger spread', 'more spread out']],
          ['class A is more consistent in the middle half', ['class a is more consistent', 'class a more consistent', 'class a is more consistent', 'less spread', 'more consistent']],
          ['IQR measures spread of middle 50% and ignores extremes', ['middle 50', 'middle half', 'spread', 'not affected by outliers', 'ignores extremes']]
        ],
        min: 3,
        model: 'Both classes have the same median of 62. Class B has a larger IQR (14 compared with 7), so its middle 50% of marks are more spread out. Class A is more consistent because it has the smaller IQR. The IQR measures the spread of the middle half of the data and is not affected by outliers.',
        w: 'Equal medians show similar typical performance; the smaller IQR shows greater consistency.',
        h: 'Compare the medians first, then the IQRs, and say which class is more consistent.'
      }
    },
    {
      id: 'comparing-distributions-outliers', sec: 'probability', sp: '6.2', diff: 'stretch', higherOnly: false, rich: false,
      title: 'Comparing distributions and outliers',
      summary: 'Compare data sets using averages and spread, and recognise how outliers affect conclusions.',
      teach: 'To compare two distributions, comment on both a typical value (mean, median or mode) and a measure of spread (range or IQR), then answer the question in context. A distribution with a higher median has a higher typical value; a smaller IQR or range means the data are more consistent. An outlier is a value that is unusually far from the rest of the data. It can raise the mean and the range dramatically, while the median and IQR barely change. When an outlier is present, report it and explain whether it should be kept or checked; do not simply ignore it. Always use the correct units and say what the comparison means in the real situation.',
      examples: [
        'Delivery times (minutes): Shop A median 24, IQR 5; Shop B median 24, IQR 11. Step 1 typical times are the same (median 24). Step 2 Shop A has the smaller IQR, so its delivery times are more consistent. Step 3 conclusion: choose Shop A if reliable delivery time matters.',
        'Test scores: 45, 48, 50, 52, 51, 95. Step 1 without 95, data cluster near 49; 95 is an outlier. Step 2 mean with 95 = 341/6 ≈ 56.8 vs without = 49.2. Step 3 median with 95 = 50.5 vs without = 50, so the median is much less affected than the mean.',
        'Plant heights: Group X median 12 cm, range 14 cm; Group Y median 18 cm, range 6 cm. Step 1 Group Y plants are typically taller (higher median). Step 2 Group Y is also more consistent (smaller range). Step 3 both conclusions should be stated in context.'
      ],
      terms: [
        ['outlier', 'A value that is much smaller or larger than most of the other data values.'],
        ['distribution', 'The overall pattern of the values of a data set, including its centre, spread and shape.'],
        ['consistent', 'Data with little spread, so values are close to the typical value.'],
        ['skewed', 'A distribution that is not symmetric, often pulled to one side by extreme values.']
      ],
      facts: [
        ['A data set has one very large outlier. Which is more affected: the mean or the median?', 'mean;the mean', 'The mean uses the size of every value, so an outlier pulls it strongly; the median depends on position.', 'Which average adds every value together?'],
        ['Store A has median price £12 and IQR £3; Store B has median £12 and IQR £8. Which store has more consistent prices?', 'Store A;A;store a', 'Store A has the smaller IQR, so its middle 50% of prices are closer together.', 'Smaller IQR means more consistent.'],
        ['If a distribution has median 20, Q1 15 and Q3 23, what is the IQR?', '8', 'IQR = 23 - 15 = 8.', 'Subtract Q1 from Q3.'],
        ['A value much larger than the rest of the data is called what?', 'outlier;an outlier', 'An unusually extreme value is an outlier.', 'It lies far outside the main group.']
      ],
      calcs: [
        ['Data: 10, 12, 11, 13, 12, 60. What is the range?', 50, 'Range = 60 - 10 = 50.', 0.001, '50', 'Largest minus smallest.'],
        ['Data: 8, 10, 12, 14, 16. What is the IQR?', 6, 'n = 5; Q1 is halfway between 8 and 10, so 9; Q3 is halfway between 14 and 16, so 15; IQR = 15 - 9 = 6.', 0.001, '6', 'Use positions 1.5 and 4.5 for Q1 and Q3.']
      ],
      choice: ['Which pair of statistics best compares both the typical value and the consistency of two data sets?', ['Mean and mode', 'Median and IQR', 'Mode and total', 'Range and total'], 1, 'The median describes a typical value and the IQR describes spread/consistency, especially with outliers.', 'Choose one average and one measure of spread.'],
      written: {
        p: 'Machine A produces bolts with mean length 50 mm and range 4 mm. Machine B produces bolts with mean length 50 mm and range 12 mm. Compare the machines and explain why the range alone might be misleading if one bolt is an outlier.',
        kp: [
          ['same mean length', ['both have mean 50', 'same mean', 'mean 50 mm', 'equal mean']],
          ['Machine A is more consistent/smaller range', ['machine a', 'more consistent', 'smaller range', 'less variation', 'less spread']],
          ['range is affected by outliers', ['range uses the largest and smallest', 'affected by outliers', 'sensitive to outliers', 'one extreme value']],
          ['IQR could be used instead as it ignores extremes', ['iqr', 'interquartile range', 'middle 50', 'not affected by outliers', 'quartiles']]
        ],
        min: 3,
        model: 'Both machines have the same mean length of 50 mm, but Machine A has a smaller range (4 mm compared with 12 mm), so it is more consistent. The range is affected by outliers because it uses only the largest and smallest values; one unusual bolt could make the range large even if most bolts are consistent. The IQR would be a better measure because it ignores extreme values.',
        w: 'Compare means for typical value and ranges for consistency; note that range is sensitive to outliers and IQR is more resistant.',
        h: 'State the shared mean, compare the ranges and mention which measure of spread handles outliers better.'
      }
    }
  ];
});
