/* Edexcel IGCSE Mathematics A (4MA1) Higher course data: ratio, proportion, percentages, bounds and standard form. */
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
      id: 'percentage-increase-decrease', sec: 'ratio', sp: '1.6', diff: 'foundation', higherOnly: false, rich: false,
      title: 'Percentage increase and decrease',
      summary: 'Find a percentage of an amount and use multipliers for percentage increases and decreases.',
      teach: 'A percentage is a fraction out of 100. To increase an amount by r%, multiply it by 1 + r/100. To decrease by r%, multiply by 1 - r/100. For example, a 15% increase uses the multiplier 1.15 and a 12% decrease uses 0.88. Multipliers are quicker and safer than finding 1% first, especially with a calculator. Always check that an increase gives an answer larger than the original and a decrease gives a smaller answer.',
      examples: [
        'Increase 240 by 15%. Step 1 write the multiplier 1 + 15/100 = 1.15. Step 2 calculate 240 × 1.15 = 276.',
        'Decrease 80 by 12.5%. Step 1 write the multiplier 1 - 0.125 = 0.875. Step 2 calculate 80 × 0.875 = 70.',
        'A jacket costs £64 and is reduced by 20%. The multiplier is 0.8, so the sale price is £64 × 0.8 = £51.20.'
      ],
      terms: [
        ['multiplier', 'The single decimal factor used to find a percentage change, such as 1.15 for a 15% increase.'],
        ['percentage increase', 'The amount by which a value goes up, expressed as a percentage of the original value.'],
        ['percentage decrease', 'The amount by which a value goes down, expressed as a percentage of the original value.'],
        ['original amount', 'The starting value before any percentage change is applied.']
      ],
      facts: [
        ['Increase 240 by 15%.', '276', 'The multiplier is 1.15, so 240 × 1.15 = 276.', 'Use 1 + 0.15.'],
        ['Decrease 80 by 12.5%.', '70', 'The multiplier is 1 - 0.125 = 0.875, and 80 × 0.875 = 70.', 'Use 1 - 0.125.'],
        ['What is the multiplier for an 8% increase?', '1.08', 'A percentage increase is added to 1, so 1 + 0.08 = 1.08.', 'Divide the percentage by 100 and add it to 1.'],
        ['What is the multiplier for a 15% decrease?', '0.85', 'A percentage decrease is subtracted from 1, so 1 - 0.15 = 0.85.', 'Divide the percentage by 100 and subtract it from 1.']
      ],
      calcs: [
        ['Increase 480 by 35%.', 648, '480 × 1.35 = 648.', 0.001, '648', 'Use the multiplier 1.35.'],
        ['Decrease 145 by 18%.', 118.9, '145 × 0.82 = 118.9.', 0.001, '118.9', 'Use the multiplier 0.82.']
      ],
      choice: ['Which multiplier decreases an amount by 12%?', ['0.88', '1.12', '0.12', '0.92'], 0, 'A 12% decrease leaves 88% of the original amount, so the multiplier is 0.88.', 'Subtract 0.12 from 1.'],
      written: {
        p: 'Increase 320 by 17.5%. Show the multiplier you use and your answer.',
        kp: [
          ['multiplier is 1.175', ['1.175', '1 + 17.5/100', '1 + 0.175']],
          ['multiplies 320 by the multiplier', ['320 × 1.175', '320 x 1.175', '320 * 1.175', '320 × 1.175 = 376']],
          ['answer 376', ['376']]
        ],
        min: 2,
        model: 'The multiplier is 1.175. Multiplying gives 320 × 1.175 = 376.',
        w: 'A 17.5% increase adds 0.175 to the multiplier 1, giving 1.175. Then 320 × 1.175 = 376.',
        h: 'Write 17.5% as 0.175, add 1, then multiply by 320.'
      }
    },
    {
      id: 'reverse-percentages', sec: 'ratio', sp: '1.6', diff: 'core', higherOnly: false, rich: false,
      title: 'Reverse percentages and percentage change',
      summary: 'Find the original amount before a percentage change and calculate percentage change.',
      teach: 'In a reverse percentage problem you know the value after a change and must work backwards to the original. Write the change as a multiplier and divide by it. For example, if a price after a 20% increase is £54, the original price is 54 ÷ 1.2 = £45. Do not subtract 20% of the new amount: that finds a percentage of the wrong value. Percentage change is always change ÷ original amount × 100.',
      examples: [
        'A price is £54 after a 20% increase. Find the original price. Step 1 the multiplier is 1.2. Step 2 divide: 54 ÷ 1.2 = 45, so the original price was £45.',
        'A price is £68 after a 15% discount. The multiplier is 0.85, so the original price is 68 ÷ 0.85 = £80.',
        'The cost of a ticket rises from £40 to £46. The change is £6, so percentage change = 6 ÷ 40 × 100 = 15%.'
      ],
      terms: [
        ['reverse percentage', 'Working backwards from a value after a percentage change to find the original value.'],
        ['percentage change', 'Change divided by the original value, multiplied by 100.'],
        ['original value', 'The value before a change; it is the denominator in a percentage change calculation.'],
        ['multiplier', 'The decimal factor representing the percentage change, such as 1.2 or 0.85.']
      ],
      facts: [
        ['A price after a 20% increase is £78. What was the original price?', '£65;65', 'The multiplier is 1.2, so 78 ÷ 1.2 = 65.', 'Divide by 1.2.'],
        ['A price after a 15% discount is £68. What was the original price?', '£80;80', 'The multiplier is 0.85, so 68 ÷ 0.85 = 80.', 'Divide by 0.85.'],
        ['A value changes from 40 to 46. What is the percentage increase?', '15%', 'Change = 6; 6 ÷ 40 × 100 = 15%.', 'Divide the change by the original value.'],
        ['To reverse a 30% increase, what multiplier do you divide by?', '1.3', 'After a 30% increase a value is 130% of the original, so divide by 1.3.', 'Add 0.30 to 1.']
      ],
      calcs: [
        ['After a 12% increase a total is 84. Find the original total.', 75, 'The multiplier is 1.12, so 84 ÷ 1.12 = 75.', 0.001, '75', 'Divide by 1.12.'],
        ['A price changes from £250 to £300. Calculate the percentage increase.', 20, 'Increase = 50; 50 ÷ 250 × 100 = 20%.', 0.001, '20', 'Divide the increase by the original price.']
      ],
      choice: ['A coat costs £36 after a 25% discount. What was its original price?', ['£48', '£45', '£27', '£9'], 0, 'The multiplier is 0.75, so 36 ÷ 0.75 = 48. The original price was £48.', 'Divide £36 by 0.75.'],
      written: {
        p: 'After a 15% increase, a value is 92. Find the original value. Explain why subtracting 15% of 92 is not the correct method.',
        kp: [
          ['divides by 1.15', ['92 ÷ 1.15', '92 / 1.15', '92÷1.15', '92/1.15', 'divide by 1.15', '÷ 1.15']],
          ['original value is 80', ['80']],
          ['does not subtract 15% of 92 because 92 includes the increase', ['92 includes', 'wrong base', 'new amount', 'not the original', 'percentage of the wrong', 'subtracting 15% of 92 does not']]
        ],
        min: 2,
        model: 'The multiplier for a 15% increase is 1.15, so the original value is 92 ÷ 1.15 = 80. Subtracting 15% of 92 is wrong because 15% must be taken of the original value, not of the new value 92 which already includes the increase.',
        w: 'Reverse percentages divide by the multiplier 1.15 to get 80; taking 15% of the new value uses the wrong base.',
        h: 'Divide by 1.15, then explain why the new value is not the original.'
      }
    },
    {
      id: 'compound-interest-depreciation', sec: 'ratio', sp: '1.6', diff: 'core', higherOnly: false, rich: false,
      title: 'Compound interest and depreciation',
      summary: 'Use repeated multipliers and powers to calculate compound interest, growth and depreciation.',
      teach: 'Compound interest adds interest to the account, and later interest is calculated on the new balance. After n years, amount = initial amount × multiplier^n. For 4% growth the multiplier is 1.04; for 12% depreciation the multiplier is 0.88. Depreciation means a value decreases by the same percentage each year. Never use simple interest for a compound problem unless told to.',
      examples: [
        '£2000 is invested at 3% compound interest for 2 years. The multiplier is 1.03, so the amount is 2000 × 1.03² = £2121.80.',
        'A car worth £12 000 depreciates by 15% each year. After 3 years its value is 12 000 × 0.85³ = £7369.50.',
        '£5000 grows at 4% per year for 2 years: 5000 × 1.04² = £5408.'
      ],
      terms: [
        ['compound interest', 'Interest earned on both the original amount and the interest already added.'],
        ['depreciation', 'A repeated percentage decrease in the value of an item.'],
        ['appreciation', 'A repeated percentage increase in the value of an item.'],
        ['principal', 'The original amount of money invested or borrowed.']
      ],
      facts: [
        ['£1000 is invested at 2% compound interest for 3 years. What is the amount to the nearest penny?', '£1061.21;1061.21', '1000 × 1.02³ = 1061.208, which is £1061.21 to the nearest penny.', 'Use 1000 × 1.02³.'],
        ['Which single multiplier gives a 5% annual depreciation over 4 years?', '0.95^4;0.95⁴', 'Each year multiplies the value by 0.95, so four years use 0.95^4.', 'Multiply 0.95 by itself four times.'],
        ['£5000 grows at 4% compound interest for 2 years. What is the value?', '£5408;5408', '5000 × 1.04² = 5000 × 1.0816 = 5408.', 'Use 1.04².'],
        ['A £20 000 car loses 10% of its value in one year. What is it worth after one year?', '£18 000;18000;£18000', '20000 × 0.9 = 18000.', 'Use the multiplier 0.9.']
      ],
      calcs: [
        ['£3000 is invested at 4% compound interest for 2 years. Find the amount in pounds.', 3244.8, '3000 × 1.04² = 3000 × 1.0816 = 3244.80.', 0.01, '3244.80', 'Use 3000 × 1.04².'],
        ['A machine costs £18 000 and depreciates by 12% each year. Find its value after 2 years in pounds.', 13939.2, '18000 × 0.88² = 18000 × 0.7744 = 13939.20.', 0.01, '13939.20', 'Use 18000 × 0.88².']
      ],
      choice: ['A machine worth £8000 depreciates by 6% each year. Which calculation gives its value after 3 years?', ['8000 × 0.94³', '8000 × 0.06³', '8000 × 1.06³', '8000 × 0.94 × 3'], 0, 'A 6% depreciation uses the multiplier 0.94 each year, so after 3 years the value is 8000 × 0.94³.', 'Each year leaves 94% of the value.'],
      written: {
        p: '£1000 is invested at 10% per year for 2 years. Explain the difference between simple interest and compound interest, and find the difference in the total interest earned.',
        kp: [
          ['simple interest is £200 on £1000 over 2 years', ['200', '£200', '20% of 1000']],
          ['compound amount is 1000 × 1.1² = £1210', ['1.1^2', '1.1²', '1210', '£1210']],
          ['compound interest is £210 and difference is £10', ['210', '£210', '10', '£10', 'difference is 10', 'difference is £10']]
        ],
        min: 2,
        model: 'Simple interest is 10% of the original £1000 each year, so £100 × 2 = £200. Compound interest uses 1000 × 1.1² = £1210, so £210 interest is earned. The difference is £210 - £200 = £10 because compound interest also earns interest on the first year interest.',
        w: 'Simple interest uses the original amount each year; compound interest multiplies by 1.1 twice, giving £1210 and £10 more interest.',
        h: 'Compare 10% of £1000 for two years with £1000 × 1.1².'
      }
    },
    {
      id: 'ratio-sharing', sec: 'ratio', sp: '1.7', diff: 'foundation', higherOnly: false, rich: false,
      title: 'Ratio sharing and simplifying',
      summary: 'Simplify ratios, share amounts in a ratio and work with three-part ratios.',
      teach: 'A ratio compares quantities. Simplify a ratio by dividing every part by the highest common factor. To share an amount in a ratio, add the parts to find the total number of parts, divide the amount by this total to find the value of one part, then multiply by each share. For a three-part ratio, use the same method with all three parts.',
      examples: [
        'Simplify 18 : 24. Divide both parts by 6 to get 3 : 4.',
        'Share £84 in the ratio 3 : 4. Total parts = 7, one part = 84 ÷ 7 = £12, so the shares are £36 and £48.',
        'Share 200 in the ratio 2 : 3 : 5. Total parts = 10, one part = 20, so the shares are 40, 60 and 100.'
      ],
      terms: [
        ['ratio', 'A comparison of quantities by division, written with parts separated by a colon.'],
        ['simplify', 'Divide all parts of a ratio by their highest common factor.'],
        ['share', 'Split an amount into parts that match a given ratio.'],
        ['part', 'One unit of a ratio; the value of one part is the total amount divided by the total number of parts.']
      ],
      facts: [
        ['Simplify 18 : 24.', '3:4;3 : 4', 'Divide both parts by the highest common factor 6: 18 ÷ 6 = 3 and 24 ÷ 6 = 4.', 'Find the HCF of 18 and 24.'],
        ['Share £84 in the ratio 3 : 4. Give the two shares in pounds.', '£36 and £48;36 and 48;36,48', 'Total parts = 7, one part = 84 ÷ 7 = 12, so the shares are 3 × 12 = 36 and 4 × 12 = 48.', 'Divide by 7 first.'],
        ['Share 200 in the ratio 2 : 3 : 5. What is the largest share?', '100', 'Total parts = 10, one part = 200 ÷ 10 = 20; the largest share is 5 × 20 = 100.', 'Add all three parts.'],
        ['Two quantities are in the ratio 2 : 5. The smaller is 14. What is the larger?', '35', 'One part is 14 ÷ 2 = 7, so the larger is 5 × 7 = 35.', 'Find the value of one part.']
      ],
      calcs: [
        ['Share 270 in the ratio 4 : 5. Find the larger share.', 150, 'Total parts = 9, one part = 30, so the larger share is 5 × 30 = 150.', 0.001, '150', 'Divide 270 by 9.'],
        ['Share 96 in the ratio 1 : 2 : 5. Find the smallest share.', 12, 'Total parts = 8, one part = 96 ÷ 8 = 12, so the smallest share is 12.', 0.001, '12', 'There are 8 parts altogether.']
      ],
      choice: ['Share 45 in the ratio 2 : 3. What is the smaller share?', ['18', '27', '15', '20'], 0, 'Total parts = 5, one part = 9, so the smaller share is 2 × 9 = 18.', 'Find one part before multiplying.'],
      written: {
        p: 'Share £720 in the ratio 5 : 3 : 1. Show your working and state each share.',
        kp: [
          ['total number of parts is 9', ['9 parts', 'total parts = 9', 'total = 9', '5 + 3 + 1']],
          ['one part is £80', ['80']],
          ['shares are £400, £240 and £80', ['400', '240', '80']]
        ],
        min: 2,
        model: 'The total number of parts is 5 + 3 + 1 = 9. One part is £720 ÷ 9 = £80. The shares are 5 × £80 = £400, 3 × £80 = £240 and 1 × £80 = £80.',
        w: 'Dividing the total by 9 gives one part, then multiply by 5, 3 and 1.',
        h: 'Add 5 + 3 + 1 first.'
      }
    },
    {
      id: 'ratio-problem-solving-maps', sec: 'ratio', sp: '1.7', diff: 'core', higherOnly: false, rich: false,
      title: 'Ratio problems, scale drawings and maps',
      summary: 'Use ratios and map scales in multi-step problems, recipes and mixing questions.',
      teach: 'A map scale such as 1 : 25 000 means 1 cm on the map represents 25 000 cm in real life. Convert the real length to metres or kilometres (100 cm = 1 m, 1000 m = 1 km). In recipe or mixing problems, keep the same ratio: multiply or divide every quantity by the same factor. For difference questions, find the value of one part first, then subtract the smaller number of parts from the larger.',
      examples: [
        'On a 1 : 25 000 map, a distance is 4 cm. Real distance = 4 × 25 000 = 100 000 cm = 1 km.',
        'A recipe uses flour and sugar in the ratio 2 : 3. For 600 g of flour, one part is 300 g, so sugar is 3 × 300 = 900 g.',
        'Divide 120 in the ratio 5 : 7. Total parts = 12, one part = 10, so the difference is (7 - 5) × 10 = 20.'
      ],
      terms: [
        ['scale', 'The ratio of a length on a drawing or map to the real length, such as 1 : 50 000.'],
        ['unitary method', 'Find the value of one part or one item first, then multiply to find the required amount.'],
        ['proportion', 'A statement that two ratios are equal, used to scale quantities up or down.'],
        ['difference', 'The larger share minus the smaller share in a ratio problem.']
      ],
      facts: [
        ['A 1 : 25 000 map shows 4 cm. What is the real distance in km?', '1 km;1km;1', '4 × 25 000 = 100 000 cm = 1000 m = 1 km.', 'Convert 100 000 cm to km.'],
        ['A 1 : 50 000 map shows 3.5 cm. What is the real distance in km?', '1.75 km;1.75', '3.5 × 50 000 = 175 000 cm = 1.75 km.', 'Multiply by 50 000 then divide by 100 000.'],
        ['Flour and sugar are mixed in the ratio 2 : 3. For 600 g of flour, how much sugar is needed?', '900 g;900g;900', 'One part is 600 ÷ 2 = 300 g, so sugar is 3 × 300 = 900 g.', 'Find one part first.'],
        ['Divide 120 in the ratio 5 : 7. What is the difference between the two shares?', '20', 'Total parts = 12, one part = 10; difference = 2 × 10 = 20.', 'The difference is 2 parts.']
      ],
      calcs: [
        ['A map has scale 1 : 20 000. A road measures 6.5 cm on the map. Find its real length in km.', 1.3, '6.5 × 20000 = 130000 cm = 1.3 km.', 0.001, '1.3', 'Convert 130000 cm to km.'],
        ['Concentrate and water are mixed in the ratio 1 : 4. With 200 ml of concentrate, how many ml of drink are made altogether?', 1000, 'One part = 200 ml, so total parts = 5 and 5 × 200 = 1000 ml.', 0.001, '1000', 'There are 1 + 4 = 5 parts in total.']
      ],
      choice: ['A class has boys and girls in the ratio 4 : 5. There are 180 students. How many girls are there?', ['100', '80', '90', '120'], 0, 'Total parts = 9, one part = 20, so girls = 5 × 20 = 100.', 'Divide 180 by 9 then multiply by 5.'],
      written: {
        p: 'A concrete mix uses cement, sand and gravel in the ratio 1 : 2 : 4. The total mass is 630 kg. Find the mass of each material.',
        kp: [
          ['total of 7 parts', ['7 parts', 'total parts = 7', '1 + 2 + 4 = 7', '1+2+4', '7']],
          ['one part is 90 kg', ['90']],
          ['cement 90 kg, sand 180 kg, gravel 360 kg', ['90', '180', '360']]
        ],
        min: 2,
        model: 'The ratio has 1 + 2 + 4 = 7 parts, so one part is 630 ÷ 7 = 90 kg. Cement = 1 × 90 = 90 kg, sand = 2 × 90 = 180 kg and gravel = 4 × 90 = 360 kg.',
        w: 'The total number of parts is 7, giving 90 kg per part; multiply by 1, 2 and 4.',
        h: 'Find the mass of one part first.'
      }
    },
    {
      id: 'direct-inverse-proportion', sec: 'ratio', sp: '1.7', diff: 'core', higherOnly: false, rich: false,
      title: 'Direct and inverse proportion',
      summary: 'Recognise and solve direct and inverse proportion problems using the unitary method.',
      teach: 'In direct proportion, both quantities increase together at the same rate: if twice as many items are bought, twice the cost is paid. In inverse proportion, as one quantity increases the other decreases so that their product stays constant: more workers take fewer days. Use the unitary method: find the value of one item or one worker first, then multiply. For inverse proportion, multiply the two quantities to find the fixed total, then divide by the new value.',
      examples: [
        '4 pens cost £2.40, so 1 pen costs £0.60 and 7 pens cost 7 × £0.60 = £4.20.',
        '6 workers take 10 days, so the job needs 6 × 10 = 60 worker-days. With 4 workers it takes 60 ÷ 4 = 15 days.',
        'If 8 taps fill a tank in 12 minutes, the fixed work is 8 × 12 = 96 tap-minutes, so 6 taps take 96 ÷ 6 = 16 minutes.'
      ],
      terms: [
        ['direct proportion', 'Two quantities increase or decrease together so that their ratio stays constant.'],
        ['inverse proportion', 'One quantity increases as the other decreases so that their product stays constant.'],
        ['constant of proportionality', 'The fixed value k in y = kx or y = k/x that links two proportional quantities.'],
        ['unitary method', 'Find the value of one unit first, then scale to the required quantity.']
      ],
      facts: [
        ['4 pens cost £2.40. How much do 7 pens cost?', '£4.20;4.20;£4.2', 'One pen costs 2.40 ÷ 4 = £0.60, so 7 pens cost 7 × 0.60 = £4.20.', 'Find the cost of one pen.'],
        ['6 workers take 10 days. How long do 4 workers take at the same rate?', '15 days;15', 'Total work = 60 worker-days, so 60 ÷ 4 = 15 days.', 'Multiply workers by days, then divide.'],
        ['In an inverse proportion, y = k/x and y = 9 when x = 4. Find k.', '36', 'k = xy = 4 × 9 = 36.', 'For inverse proportion, k is the product.'],
        ['y is directly proportional to x and y = 12 when x = 4. Find y when x = 7.', '21', 'The constant is 12 ÷ 4 = 3, so y = 3 × 7 = 21.', 'Find y when x = 1 first.']
      ],
      calcs: [
        ['5 machines make 300 parts in 6 hours. How many parts do 8 machines make in 6 hours at the same rate?', 480, 'One machine makes 300 ÷ 5 = 60 parts, so 8 machines make 8 × 60 = 480 parts.', 0.001, '480', 'Find the output of one machine.'],
        ['8 taps fill a tank in 12 minutes. How many minutes do 6 taps take?', 16, 'Total tap-minutes = 8 × 12 = 96, so 6 taps take 96 ÷ 6 = 16 minutes.', 0.001, '16', 'This is inverse proportion.']
      ],
      choice: ['A car travels 240 km in 3 hours at a constant speed. How far does it travel in 7 hours?', ['560 km', '720 km', '103 km', '480 km'], 0, 'Speed = 240 ÷ 3 = 80 km/h, so in 7 hours it travels 7 × 80 = 560 km.', 'Find the distance travelled in 1 hour.'],
      written: {
        p: 'y is inversely proportional to x². When x = 3, y = 8. Find y when x = 4.',
        kp: [
          ['writes y = k/x²', ['y = k/x²', 'y=k/x^2', 'y = k/x^2', 'k/x²', 'k/x^2']],
          ['finds k = 72', ['72', 'k = 72', 'k=72']],
          ['calculates y = 72/16 = 4.5', ['4.5', '72/16', '4.5']]
        ],
        min: 2,
        model: 'Since y is inversely proportional to x², y = k/x². Substituting x = 3 and y = 8 gives 8 = k/9, so k = 72. When x = 4, y = 72/4² = 72/16 = 4.5.',
        w: 'Inverse proportion with x² means y = k/x²; k = y × x² = 8 × 9 = 72, then y = 72 ÷ 16 = 4.5.',
        h: 'Write y = k/x² and substitute the known pair to find k.'
      }
    },
    {
      id: 'upper-lower-bounds', sec: 'ratio', sp: '1.8', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Upper and lower bounds and error intervals',
      summary: 'Find error intervals and upper and lower bounds for numbers rounded to a given degree of accuracy.',
      teach: 'A rounded number represents a range of possible values. For a value rounded to the nearest unit of size u, the error interval is lower bound ≤ x < upper bound, where the bounds are half a unit above and below the rounded value. For example, 8 rounded to the nearest whole number could be anything from 7.5 up to but not including 8.5. Use a strict inequality at the upper bound because a value of exactly 8.5 would round up to 9. For decimal places, the unit is 0.1 for 1 d.p., 0.01 for 2 d.p., and so on.',
      examples: [
        'A length is 14 cm to the nearest cm. Half a unit is 0.5 cm, so the lower bound is 13.5 cm and the upper bound is 14.5 cm. Error interval: 13.5 ≤ x < 14.5.',
        'A mass is 3.47 kg to 2 d.p. The unit is 0.01 kg, half is 0.005 kg, so 3.465 ≤ m < 3.475.',
        'A number is 70 to the nearest 10. Half of 10 is 5, so the error interval is 65 ≤ x < 75.'
      ],
      terms: [
        ['upper bound', 'The largest value that a rounded measurement could originally have been, just below the boundary.'],
        ['lower bound', 'The smallest value that a rounded measurement could originally have been, included at the boundary.'],
        ['error interval', 'The range of values consistent with a rounded measurement, written lower ≤ x < upper.'],
        ['degree of accuracy', 'How closely a value has been rounded, such as nearest 10, nearest whole number or to 1 decimal place.']
      ],
      facts: [
        ['A number is 70 to the nearest 10. What are its lower and upper bounds?', '65 and 75;65≤x<75;65 to 75', 'Half of 10 is 5, so the bounds are 70 - 5 = 65 and 70 + 5 = 75.', 'Half the rounding unit is 5.'],
        ['A number is 3.47 to 2 decimal places. What is its upper bound?', '3.475', 'The rounding unit is 0.01, so half is 0.005 and the upper bound is 3.47 + 0.005 = 3.475.', 'Add 0.005.'],
        ['A number is 5.2 to 1 decimal place. What is its lower bound?', '5.15', 'Half of 0.1 is 0.05, so the lower bound is 5.2 - 0.05 = 5.15.', 'Subtract 0.05.'],
        ['A number is 140 to the nearest 10. What is its upper bound?', '145', 'Half of 10 is 5, so the upper bound is 140 + 5 = 145.', 'Add half the rounding unit.']
      ],
      calcs: [
        ['A length is 8.4 cm to 1 decimal place. What is its upper bound in cm?', 8.45, 'Half of 0.1 is 0.05, so the upper bound is 8.4 + 0.05 = 8.45.', 0.001, '8.45', 'Add half of 0.1.'],
        ['A mass is 120 kg to the nearest 10 kg. What is its lower bound in kg?', 115, 'Half of 10 is 5, so the lower bound is 120 - 5 = 115.', 0.001, '115', 'Subtract half of 10.']
      ],
      choice: ['A value is 5.6 to 1 decimal place. Which error interval is correct?', ['5.55 ≤ x < 5.65', '5.5 ≤ x < 5.7', '5.55 < x ≤ 5.65', '5.59 ≤ x < 5.61'], 0, 'The unit is 0.1, half is 0.05, so the interval is 5.55 ≤ x < 5.65, inclusive at the lower bound and exclusive at the upper bound.', 'Half of 0.1 is 0.05.'],
      written: {
        p: 'A number m is 40 to the nearest 10. Write its error interval and explain why the upper bound is not included.',
        kp: [
          ['half the rounding unit is 5', ['half of 10', '5', 'half the rounding unit']],
          ['lower bound is 35 and upper bound is 45', ['35', '45', '35 ≤ m < 45', '35 ≤ m']],
          ['a value of 45 would round up to 50, so 45 is not included', ['round up', 'rounds to 50', '45 would round', 'not included', 'excluded', 'would round up']]
        ],
        min: 2,
        model: 'Half of the rounding unit 10 is 5, so the error interval is 35 ≤ m < 45. The upper bound 45 is not included because a value of exactly 45 would round up to 50, not 40.',
        w: 'The interval is 35 ≤ m < 45; 45 is excluded because it rounds to 50.',
        h: 'Subtract and add half of 10, then think which way 45 rounds.'
      }
    },
    {
      id: 'bounds-calculations', sec: 'ratio', sp: '1.8', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Calculations with bounds',
      summary: 'Use upper and lower bounds to find the maximum and minimum values of expressions.',
      teach: 'To find a maximum or minimum of a calculation, choose the bounds that make the result as large or as small as possible. For a sum, maximum uses UB + UB and minimum uses LB + LB. For a difference a - b, the maximum uses UB(a) - LB(b). For a product of positive quantities, maximum uses UB × UB and minimum uses LB × LB. For a division a ÷ b, maximum uses UB(a) ÷ LB(b) and minimum uses LB(a) ÷ UB(b). Always take bounds from the unrounded values first, then calculate.',
      examples: [
        'a = 6.5 to 1 d.p. so 6.45 ≤ a < 6.55; b = 2.5 to 1 d.p. so 2.45 ≤ b < 2.55. The maximum of a + b uses 6.55 + 2.55 = 9.10.',
        'For the same a and b, the minimum of a - b uses 6.45 - 2.55 = 3.90.',
        'The maximum of a ÷ b uses the upper bound of a divided by the lower bound of b: 6.55 ÷ 2.45 = 2.673... to 3 d.p.'
      ],
      terms: [
        ['maximum value', 'The largest possible result using the upper and lower bounds of the inputs.'],
        ['minimum value', 'The smallest possible result using the upper and lower bounds of the inputs.'],
        ['bounds', 'The lower and upper limits of a rounded value.'],
        ['error interval', 'The range lower ≤ x < upper of possible original values.']
      ],
      facts: [
        ['a = 8 to the nearest whole number and b = 5 to the nearest whole number. What is the maximum possible value of ab?', '46.75', 'UB(a) = 8.5 and UB(b) = 5.5, so maximum ab = 8.5 × 5.5 = 46.75.', 'Use both upper bounds.'],
        ['a = 6.5 and b = 2.5, both to 1 decimal place. What is the maximum value of a + b?', '9.1', 'UB(a) = 6.55 and UB(b) = 2.55, so maximum sum = 9.10.', 'Add the two upper bounds.'],
        ['a = 6.5 and b = 2.5, both to 1 decimal place. What is the minimum value of a - b?', '3.9', 'LB(a) = 6.45 and UB(b) = 2.55, so minimum difference = 6.45 - 2.55 = 3.90.', 'Largest b gives the smallest difference.'],
        ['a = 8 and b = 5, both to the nearest whole number. What is the minimum value of a - b?', '2', 'LB(a) = 7.5 and UB(b) = 5.5, so minimum difference = 7.5 - 5.5 = 2.', 'Use LB(a) minus UB(b).']
      ],
      calcs: [
        ['x = 4.6 to 1 decimal place and y = 2.4 to 1 decimal place. Find the maximum value of x/y, correct to 3 decimal places.', 1.979, 'UB(x) = 4.65 and LB(y) = 2.35, so maximum = 4.65 ÷ 2.35 = 1.9787... which is 1.979 to 3 d.p.', 0.001, '1.979', 'Use UB(x) ÷ LB(y).'],
        ['x = 4.6 and y = 2.4, both to 1 decimal place. Find the minimum value of x - y.', 2.1, 'LB(x) = 4.55 and UB(y) = 2.45, so minimum = 4.55 - 2.45 = 2.10.', 0.001, '2.1', 'Use LB(x) - UB(y).']
      ],
      choice: ['p = 7.4 to 1 d.p. and q = 3.1 to 1 d.p. Which calculation gives the maximum value of p ÷ q?', ['7.45 ÷ 3.05', '7.35 ÷ 3.15', '7.45 ÷ 3.15', '7.35 ÷ 3.05'], 0, 'For a maximum quotient use the upper bound of p and the lower bound of q: 7.45 ÷ 3.05.', 'Largest numerator and smallest denominator.'],
      written: {
        p: 'A distance d = 120 km to the nearest 10 km and a time t = 3 hours to the nearest hour. Find the maximum possible speed d ÷ t. Show how you choose each bound.',
        kp: [
          ['upper bound of distance is 125 km', ['125', '125 km']],
          ['lower bound of time is 2.5 hours', ['2.5', '2.5 hours']],
          ['maximum speed is 125 ÷ 2.5 = 50 km/h', ['50', '50 km/h', '50km/h']]
        ],
        min: 2,
        model: 'To maximise speed, use the upper bound of distance, 125 km, and the lower bound of time, 2.5 hours. Maximum speed = 125 ÷ 2.5 = 50 km/h.',
        w: 'Maximum speed needs the largest distance and shortest time: 125 ÷ 2.5 = 50 km/h.',
        h: 'Use UB(distance) ÷ LB(time).'
      }
    },
    {
      id: 'standard-form', sec: 'ratio', sp: '1.9', diff: 'core', higherOnly: false, rich: false,
      title: 'Standard form',
      summary: 'Write large and small numbers in standard form and convert back to ordinary numbers.',
      teach: 'A number in standard form is written a × 10^n where 1 ≤ a < 10 and n is an integer. Large numbers have a positive power of 10, and numbers between 0 and 1 have a negative power. To write 45 000, place the decimal point after the first non-zero digit to get 4.5 and count 4 places moved, so 45 000 = 4.5 × 10⁴. To convert back, move the decimal point right for a positive power and left for a negative power.',
      examples: [
        'Write 45 000 in standard form: 4.5 × 10⁴ because the decimal point moves 4 places.',
        'Write 0.0032 in standard form: 3.2 × 10⁻³ because the decimal point moves 3 places right.',
        'Write 6.1 × 10⁵ as an ordinary number: 610 000.'
      ],
      terms: [
        ['standard form', 'A number written as a × 10^n with 1 ≤ a < 10 and n an integer.'],
        ['order of magnitude', 'The power of 10 in standard form, which shows roughly how large or small a number is.'],
        ['coefficient', 'The number a in a × 10^n; it must be at least 1 and less than 10.'],
        ['power of ten', 'The index n in 10^n, positive for large numbers and negative for small numbers.']
      ],
      facts: [
        ['Write 45 000 in standard form.', '4.5×10^4;4.5 × 10^4;4.5 x 10^4;4.5*10^4', '45 000 = 4.5 × 10 000 = 4.5 × 10⁴.', 'Place the point after 4.'],
        ['Write 0.0032 in standard form.', '3.2×10^-3;3.2 × 10^-3;3.2 x 10^-3;3.2*10^-3', '0.0032 = 3.2 ÷ 1000 = 3.2 × 10⁻³.', 'The decimal point moves 3 places right.'],
        ['Which is larger: 3.4 × 10⁵ or 4.1 × 10⁴?', '3.4 × 10⁵;3.4×10^5;3.4 x 10^5', '3.4 × 10⁵ = 340 000 and 4.1 × 10⁴ = 41 000, so 3.4 × 10⁵ is larger.', 'Compare the powers of ten first.'],
        ['Write 7.2 × 10⁻² as an ordinary number.', '0.072', 'A power of -2 moves the decimal point 2 places left: 0.072.', 'Move the decimal point left.']
      ],
      calcs: [
        ['Write 6 × 10^7 as an ordinary number.', 60000000, '10^7 = 10 000 000, so 6 × 10^7 = 60 000 000.', 0.5, '60000000', 'Move the decimal point 7 places right.'],
        ['Work out (8.4 × 10^5) ÷ (4 × 10^2).', 2100, '8.4 ÷ 4 = 2.1 and 10^5 ÷ 10^2 = 10^3, so 2.1 × 10^3 = 2100.', 0.001, '2100', 'Divide the coefficients and subtract the indices.']
      ],
      choice: ['Which number is correctly written in standard form?', ['3.4 × 10³', '34 × 10³', '0.34 × 10⁴', '34 × 10⁻³'], 0, 'In standard form the coefficient must be at least 1 and less than 10; only 3.4 × 10³ meets this.', 'Check the coefficient is between 1 and 10.'],
      written: {
        p: 'Write 0.00062 in standard form. Explain how you decide the power of 10.',
        kp: [
          ['coefficient is 6.2', ['6.2']],
          ['decimal point moves 4 places to the right', ['4 places', 'four places', '4']],
          ['answer is 6.2 × 10⁻⁴', ['6.2 × 10^-4', '6.2×10^-4', '6.2 x 10^-4', '6.2 × 10⁻⁴', '6.2×10⁻⁴']]
        ],
        min: 2,
        model: 'Write the coefficient between 1 and 10 as 6.2. The decimal point moves 4 places to the right to reach 6.2, so the power is -4 and the answer is 6.2 × 10⁻⁴.',
        w: 'The coefficient is 6.2 and the decimal point moves 4 places right, so the power is -4.',
        h: 'Count places from 0.00062 to 6.2.'
      }
    },
    {
      id: 'standard-form-calculations', sec: 'ratio', sp: '1.9', diff: 'core', higherOnly: false, rich: false,
      title: 'Calculations in standard form',
      summary: 'Add, subtract, multiply and divide numbers in standard form and give answers in standard form.',
      teach: 'To multiply numbers in standard form, multiply the coefficients and add the powers of 10. To divide, divide the coefficients and subtract the powers. To add or subtract, it is easiest to write both numbers with the same power of 10 or convert them to ordinary numbers first. After any calculation, check that the coefficient is between 1 and 10 and adjust the power if it is not.',
      examples: [
        '(4 × 10⁵) + (3 × 10⁵) = 7 × 10⁵ because both terms have the same power.',
        '(6 × 10⁷) ÷ (2 × 10²) = (6 ÷ 2) × 10^(7-2) = 3 × 10⁵.',
        'Step 1 multiply 5 × 4 = 20; step 2 add the indices 3 + (-2) = 1, giving 20 × 10¹ = 2 × 10².'
      ],
      terms: [
        ['coefficient', 'The decimal number a in a × 10^n, which must be at least 1 and less than 10.'],
        ['index', 'The power of ten; add indices when multiplying and subtract when dividing.'],
        ['scientific notation', 'Another name for standard form using powers of ten.'],
        ['significant figures', 'The number of meaningful digits used to round a value; 2.1 × 10³ has two significant figures.']
      ],
      facts: [
        ['Work out (4 × 10⁵) + (3 × 10⁵). Give the answer in standard form.', '7×10^5;7 × 10^5;7 x 10^5', 'Both terms are in hundred-thousands, so 4 + 3 = 7 and the answer is 7 × 10⁵.', 'Add the coefficients.'],
        ['Work out (6 × 10⁷) ÷ (2 × 10²). Give the answer in standard form.', '3×10^5;3 × 10^5;3 x 10^5', '6 ÷ 2 = 3 and 10^7 ÷ 10^2 = 10^5, so the answer is 3 × 10⁵.', 'Subtract the indices.'],
        ['Work out (5 × 10³) × (4 × 10⁻²). Give the answer in standard form.', '2×10^2;2 × 10^2;2 x 10^2', '5 × 4 = 20 and 10³ × 10⁻² = 10¹, so 20 × 10 = 2 × 10².', '20 × 10¹ needs adjusting to standard form.'],
        ['Work out (9 × 10⁶) - (4 × 10⁶). Give the answer in standard form.', '5×10^6;5 × 10^6;5 x 10^6', '9 - 4 = 5 with the same power, so 5 × 10⁶.', 'Subtract the coefficients.']
      ],
      calcs: [
        ['Work out (2.5 × 10^6) × (4 × 10^3). Write your answer as an ordinary number.', 10000000000, '2.5 × 4 = 10 and 10^6 × 10^3 = 10^9, so 10 × 10^9 = 10^10 = 10 000 000 000.', 0.5, '10000000000', 'Adjust 10 × 10^9 into standard form first.'],
        ['Work out (8 × 10^-3) ÷ (2 × 10^-5). Write your answer as an ordinary number.', 400, '8 ÷ 2 = 4 and 10^-3 ÷ 10^-5 = 10^2, so 4 × 10^2 = 400.', 0.001, '400', 'Subtract the indices: -3 - (-5) = 2.']
      ],
      choice: ['Work out (3 × 10⁴) + (5 × 10³). Give the answer in standard form.', ['3.5 × 10⁴', '8 × 10⁴', '1.5 × 10⁵', '3.5 × 10⁷'], 0, '3 × 10⁴ = 30 000 and 5 × 10³ = 5 000; the total is 35 000 = 3.5 × 10⁴.', 'Convert both to ordinary numbers or make the powers match.'],
      written: {
        p: 'Work out (6 × 10⁴) ÷ (1.5 × 10⁻²). Show your working and give the answer in standard form.',
        kp: [
          ['divides coefficients to get 4', ['6 ÷ 1.5', '6/1.5', '4']],
          ['subtracts indices: 4 - (-2) = 6', ['4 - (-2)', '10^6', '10⁶', 'subtract', '4 + 2']],
          ['answer is 4 × 10⁶', ['4 × 10^6', '4×10^6', '4 x 10^6', '4 × 10⁶', '4×10⁶']]
        ],
        min: 2,
        model: 'Divide the coefficients: 6 ÷ 1.5 = 4. Subtract the indices: 4 - (-2) = 6. So the answer is 4 × 10⁶.',
        w: 'Coefficients divide to 4 and powers subtract to give 10^6, so 4 × 10⁶.',
        h: 'Use 6 ÷ 1.5 and then subtract the powers.'
      }
    },
    {
      id: 'algebraic-proportion-construction', sec: 'ratio', sp: '2.5', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Setting up proportion equations',
      summary: 'Write and use equations for direct, inverse, square, cube and root proportionality.',
      teach: 'Proportionality symbols let you write an equation with a constant k. If y is directly proportional to x, write y ∝ x and then y = kx. If y is inversely proportional to x², write y ∝ 1/x² and then y = k/x². Find k by substituting a known pair of values. For root proportionality y ∝ √x gives y = k√x; for cube proportionality y ∝ x³ gives y = kx³. Once k is known, the equation can be used to find any missing value.',
      examples: [
        'y ∝ x and y = 15 when x = 5. Substitute: 15 = k × 5, so k = 3 and y = 3x.',
        'y ∝ x² and y = 36 when x = 3. Then 36 = k × 9, so k = 4 and y = 4x².',
        'y ∝ 1/x and y = 6 when x = 2. Then 6 = k/2, so k = 12 and y = 12/x.'
      ],
      terms: [
        ['constant of proportionality', 'The number k that turns a proportionality statement into an equation.'],
        ['directly proportional', 'Written y ∝ x, meaning y = kx for some constant k.'],
        ['inversely proportional', 'Written y ∝ 1/x, meaning y = k/x for some constant k.'],
        ['proportionality equation', 'An equation such as y = kx² or y = k/x that links two variables through k.']
      ],
      facts: [
        ['y ∝ x and y = 15 when x = 5. Find k.', '3', 'y = kx, so 15 = 5k and k = 3.', 'Divide y by x.'],
        ['y ∝ x² and y = 36 when x = 3. Find k.', '4', 'y = kx², so 36 = 9k and k = 4.', 'Divide by x² = 9.'],
        ['y ∝ 1/x and y = 6 when x = 2. Find k.', '12', 'y = k/x, so k = xy = 2 × 6 = 12.', 'Multiply x and y.'],
        ['y ∝ x³ and y = 24 when x = 2. Find k.', '3', 'y = kx³, so 24 = 8k and k = 3.', 'Divide by 2³ = 8.']
      ],
      calcs: [
        ['y ∝ x² and y = 50 when x = 5. Find y when x = 2.', 8, 'y = kx² gives 50 = 25k, so k = 2. Then y = 2 × 2² = 8.', 0.001, '8', 'Find k first, then substitute x = 2.'],
        ['y ∝ 1/x and y = 4 when x = 3. Find y when x = 6.', 2, 'y = k/x gives k = 3 × 4 = 12. Then y = 12 ÷ 6 = 2.', 0.001, '2', 'For inverse proportion k = xy.']
      ],
      choice: ['If y is directly proportional to the square root of x, which equation is correct?', ['y = k√x', 'y = kx²', 'y = k/x', 'y = kx'], 0, 'Direct proportion to √x means y = k√x.', 'Replace ∝ by = k and keep the same expression.'],
      written: {
        p: 'y is inversely proportional to x². When x = 2, y = 9. Find the equation linking y and x, and find y when x = 3.',
        kp: [
          ['writes y = k/x²', ['y = k/x²', 'y=k/x^2', 'y = k/x^2', 'k/x²', 'k/x^2']],
          ['finds k = 36', ['36', 'k = 36', 'k=36']],
          ['finds y = 4 when x = 3', ['4', 'y = 4', 'y=4', '36/9']]
        ],
        min: 2,
        model: 'Since y is inversely proportional to x², y = k/x². Substituting gives 9 = k/4, so k = 36 and the equation is y = 36/x². When x = 3, y = 36/9 = 4.',
        w: 'Inverse square proportion gives y = k/x²; k = 9 × 4 = 36, then y = 36 ÷ 9 = 4.',
        h: 'Start with y = k/x² and use x = 2, y = 9.'
      }
    },
    {
      id: 'inverse-proportion-equations', sec: 'ratio', sp: '2.5', diff: 'stretch', higherOnly: true, rich: false,
      title: 'Solving inverse proportion equations',
      summary: 'Use inverse, inverse-square and inverse-cube proportionality equations to find missing values.',
      teach: 'For inverse proportion, write the equation with the correct power or root, find k using a known pair, then substitute the new value. If y ∝ 1/x², then y = k/x² and k = yx². If y ∝ 1/x³, then y = k/x³ and k = yx³. To find x when y is known, rearrange the equation carefully and take the positive root when x represents a physical quantity such as length or time.',
      examples: [
        'y ∝ 1/x² and y = 3 when x = 4. Then k = 3 × 16 = 48, so y = 48/x².',
        'When y = 12 in y = 48/x², 12 = 48/x², so x² = 4 and x = 2.',
        'y ∝ 1/x³ and y = 2 when x = 3 gives k = 54, so when x = 6, y = 54 ÷ 216 = 0.25.'
      ],
      terms: [
        ['inverse proportion', 'A relationship where one quantity decreases as the other increases and their product is constant.'],
        ['proportional to', 'The phrase represented by ∝, replaced by = k when an equation is written.'],
        ['constant', 'A value that stays fixed, such as k in y = k/x².'],
        ['unknown', 'The value to be found after the proportionality equation has been set up.']
      ],
      facts: [
        ['y = k/x² and k = 48. Find y when x = 4.', '3', 'y = 48 ÷ 4² = 48 ÷ 16 = 3.', 'Square x before dividing.'],
        ['y ∝ 1/x³ and y = 3 when x = 2. Find k.', '24', 'k = yx³ = 3 × 2³ = 3 × 8 = 24.', 'Multiply y by x³.'],
        ['y is inversely proportional to x. When x = 2, y = 10. Find y when x = 5.', '4', 'k = xy = 20, so y = 20 ÷ 5 = 4.', 'Find k = xy first.'],
        ['y ∝ 1/√x and y = 4 when x = 4. Find k.', '8', 'y = k/√x, so k = y√x = 4 × 2 = 8.', 'Multiply y by √x.']
      ],
      calcs: [
        ['y is inversely proportional to x². When x = 4, y = 3. Find x when y = 12.', 2, 'k = yx² = 3 × 16 = 48. Then 12 = 48/x², so x² = 4 and x = 2.', 0.001, '2', 'Find k, then solve 12 = 48/x².'],
        ['y is inversely proportional to x³. When x = 3, y = 2. Find y when x = 6.', 0.25, 'k = 2 × 3³ = 54. Then y = 54 ÷ 6³ = 54 ÷ 216 = 0.25.', 0.001, '0.25', 'Use k = yx³.']
      ],
      choice: ['y is inversely proportional to x². When x = 2, y = 5. What is y when x = 5?', ['0.8', '2', '12.5', '0.5'], 0, 'k = 5 × 2² = 20, so y = 20 ÷ 5² = 20 ÷ 25 = 0.8.', 'Find k = yx² first.'],
      written: {
        p: 'y is inversely proportional to x². When x = 3, y = 8. Find x when y = 2.',
        kp: [
          ['finds k = 72', ['72', 'k = 72', 'k=72']],
          ['sets up 2 = 72/x² or x² = 36', ['72/x²', '72/x^2', 'x² = 36', 'x^2 = 36']],
          ['solves x = 6', ['x = 6', 'x=6', '6']]
        ],
        min: 3,
        model: 'Since y ∝ 1/x², y = k/x². Using x = 3 and y = 8 gives k = 8 × 9 = 72. When y = 2, 2 = 72/x², so x² = 36 and x = 6.',
        w: 'k = 72 gives the equation y = 72/x²; substituting y = 2 gives x² = 36, so x = 6.',
        h: 'Find k = yx², then rearrange 2 = 72/x².'
      }
    }
  ];
});
