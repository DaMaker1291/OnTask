/* AQA GCSE Geography 8035 course, data file 5: Paper 2 The changing economic world. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.OnTaskGeoParts = root.OnTaskGeoParts || [];
    var list = factory();
    for (var i = 0; i < list.length; i++) root.OnTaskGeoParts.push(list[i]);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return [
    {
      id: 'development-classification', sec: 'p2-economic', sp: ['3.2.2'], diff: 'foundation',
      title: 'Development and classifying countries',
      summary: 'Learn what development means and how countries are classified as LICs, NEEs and HICs using economic data.',
      teach: 'Development is an improvement in the quality of life of people, including income, health, education and rights. Countries are often classified by the World Bank using gross national income (GNI) per capita. Low-income countries (LICs) have low GNI per capita, limited industry and often rely on agriculture. Newly emerging economies (NEEs) are countries such as China, India, Brazil and Nigeria whose economies are growing quickly and moving from agriculture and manufacturing towards services. High-income countries (HICs) such as the UK, USA and Japan have high GNI per capita and mostly tertiary and quaternary industries. The Brandt line is a simple map line that separates richer northern countries from poorer southern countries. A choropleth map shows this pattern, but a country can change category as its economy grows. Classifying countries helps organisations compare development and decide where to give aid.',
      examples: [
        'A choropleth world map shades countries by GNI per capita. Step 1 describe the pattern: the darkest high-income countries are mostly in North America, Europe and Australasia, while many light LICs are in sub-Saharan Africa. Step 2 use data: name one HIC and one LIC and quote their values. Step 3 explain: the map shows the global development gap, but it hides inequality inside each country.',
        'A data table gives four countries: A GNI $650 and life expectancy 55; B GNI $2,500 and life expectancy 68; C GNI $22,000 and life expectancy 76; D GNI $58,000 and life expectancy 82. Step 1 classify: A is LIC, B is NEE, C and D are HICs. Step 2 explain: development is wider than income because health also improves as income rises.',
        'A line graph shows China GNI per capita rising from under $1,000 in 2000 to over $10,000. Step 1 describe the trend. Step 2 explain why the classification changed from LIC to NEE: manufacturing, exports and urbanisation grew quickly. Step 3 evaluate: rapid growth has lifted many people out of poverty but has also increased inequality and pollution.'
      ],
      terms: [
        ['development', 'An improvement in the quality of life of people, including income, health, education and rights.', 'developing'],
        ['low-income country (LIC)', 'A country with low GNI per capita, limited industry and often heavy reliance on farming.', 'LIC;LICs;low-income countries'],
        ['newly emerging economy (NEE)', 'A country whose economy is growing quickly as it changes from farming and manufacturing towards services.', 'NEE;NEEs;newly emerging economies'],
        ['high-income country (HIC)', 'A country with high GNI per capita and mainly tertiary and quaternary industries.', 'HIC;HICs;high-income countries']
      ],
      facts: [
        ['Describe how countries can be classified as LIC, NEE or HIC.', 'using GNI per capita;by GNI per capita;World Bank income groups', 'Countries are classified into LIC, NEE and HIC groups mainly by their GNI per capita.', 'Think about the income measure used by the World Bank.'],
        ['Explain why a country may change from LIC to NEE over time.', 'economic growth in manufacturing and services;rapid industrialisation and urbanisation;growth in GNI per capita', 'Fast economic growth, industrialisation and urbanisation raise GNI per capita and move a country towards NEE status.', 'Link changing industry to rising income.'],
        ['State one characteristic of an LIC.', 'low GNI per capita;many people work in agriculture;limited industry;low life expectancy', 'LICs often have low GNI per capita, limited industry and many people working in farming.', 'Think about income and jobs.'],
        ['State what the Brandt line shows.', 'the divide between richer northern countries and poorer southern countries;the development gap between north and south;richer north and poorer south', 'The Brandt line separates richer northern countries from poorer southern countries on a world map.', 'It is a simple line on a world map.']
      ],
      calcs: [
        ['A country has a total GNI of $420 billion and a population of 1.4 billion. Calculate its GNI per capita.', 300, 'USD', 0.5, '300', 'GNI per capita = 420,000,000,000 / 1,400,000,000 = $300.', 'Divide total GNI by population.'],
        ['A country GNI per capita rises from $1,200 to $1,500. Calculate the percentage increase.', 25, '%', 0.1, '25', 'Increase = 1,500 - 1,200 = $300. Percentage increase = 300 / 1,200 x 100 = 25%.', 'Find the change, divide by the original and multiply by 100.']
      ],
      choice: ['Evaluate which country is most likely to be classified as an HIC.', ['A country with high GNI per capita, high HDI and most workers in services', 'A country with low GNI per capita and most workers in subsistence farming', 'A country with rapidly growing manufacturing and low HDI', 'A country with low life expectancy and low literacy but large oil reserves'], 0, 'HICs have high GNI per capita and high human development, with most workers in service and knowledge industries.', 'Look for high income plus high health and education.'],
      written: ['Explain why a country can change its development classification over time. (4 marks)', [
        ['Economic growth and rising GNI per capita', ['economic growth', 'GNI per capita', 'income rises', 'rising income']],
        ['Industrialisation and growth of manufacturing', ['industrialisation', 'manufacturing', 'factories', 'industry grows']],
        ['Growth of services and trade', ['services', 'trade', 'exports', 'tertiary']],
        ['Improvements in health and education raise HDI', ['health', 'education', 'HDI', 'life expectancy']],
        ['Investment and urbanisation create more jobs', ['investment', 'urbanisation', 'jobs', 'TNCs']]
      ], 3, 'Economic growth raises GNI per capita, while industrialisation and the growth of manufacturing create more jobs. Export trade and the growth of services bring more income into the country. Investment in health and education improves life expectancy and literacy, so HDI rises too. These changes can move a country from LIC to NEE and eventually to HIC status.', 'Explain how income and industry change as a country develops.', 'Mention more than income: include jobs, trade, health and education.'],
      recap: 'Countries are classified as LIC, NEE or HIC mainly by GNI per capita; development is wider than income and includes health, education and quality of life.'
    },
    {
      id: 'development-indicators', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'Measuring development: GNI, HDI and other indicators',
      summary: 'Learn the main economic and social indicators used to measure development, including GNI and the Human Development Index.',
      teach: 'Development is measured using economic and social indicators. Economic indicators include GNI per capita (total income divided by population), GDP and the percentage of workers in each sector. Social indicators include life expectancy, infant mortality, literacy rate, years of schooling and access to clean water. The Human Development Index (HDI) combines life expectancy, education (mean and expected years of schooling) and GNI per capita into one number from 0 to 1. A country with HDI close to 1 has high human development; a country with HDI close to 0 has low human development. The HDI is useful because it shows more than income, but it is still an average. A world map of HDI and a scatter graph of GNI against life expectancy show that richer countries usually have longer lives, but the relationship is not perfect. A population pyramid can also show development through the shape of the population.',
      examples: [
        'A scatter graph plots GNI per capita against life expectancy for 30 countries. Step 1 describe the relationship: as GNI per capita rises, life expectancy generally rises, but the curve flattens at high incomes. Step 2 identify anomalies: some middle-income countries have unusually high life expectancy because of good healthcare. Step 3 explain: income helps health, but spending on health and education also matters.',
        'A table gives HDI for three countries: 0.92, 0.67 and 0.41. Step 1 rank them: 0.92 is highest, 0.41 is lowest. Step 2 explain why HDI is useful: it combines health, education and income, so it is broader than GNI alone. Step 3 evaluate a limitation: the HDI is a national average and hides inequality between rich and poor regions.',
        'A population pyramid for a country with a wide base and narrow top shows many children and few older people. Step 1 describe the shape. Step 2 explain the link to development: high birth rates and lower life expectancy often mean lower development. Step 3 compare it with a pyramid that has a narrow base and wide top, which suggests an ageing, higher-income population.'
      ],
      terms: [
        ['development gap', 'The difference in development and living standards between richer and poorer countries or regions.', 'development gaps'],
        ['Human Development Index (HDI)', 'A score from 0 to 1 combining life expectancy, education and GNI per capita.', 'HDI'],
        ['gross national income (GNI) per capita', 'The total income of a country divided by its population, usually in US dollars.', 'GNI per capita;GNI'],
        ['gross domestic product (GDP)', 'The total value of goods and services produced inside a country in a year.', 'GDP']
      ],
      facts: [
        ['Describe what the Human Development Index (HDI) measures.', 'life expectancy education and GNI per capita;health education and income;life expectancy, schooling and income', 'HDI combines life expectancy, education and GNI per capita into a score from 0 to 1.', 'It has three components.'],
        ['Explain why the HDI is a better measure of development than GNI alone.', 'it includes health and education as well as income;it shows quality of life not just money', 'HDI includes health and education as well as income, so it shows quality of life and not only money.', 'Think about what GNI leaves out.'],
        ['State the GNI per capita of a country with total GNI $60 billion and population 30 million.', '2000 USD;$2000;2000 dollars', 'GNI per capita = 60,000,000,000 / 30,000,000 = $2,000.', 'Divide total GNI by population.'],
        ['State one social indicator of development.', 'life expectancy;literacy rate;infant mortality;access to clean water;years of schooling', 'Social indicators include life expectancy, literacy rate, infant mortality and access to clean water.', 'Choose a measure of health or education.']
      ],
      calcs: [
        ['Country A has a GNI per capita of $1,200. It rises to $1,500. Calculate the percentage increase.', 25, '%', 0.1, '25', 'Increase = 300. Percentage increase = 300 / 1,200 x 100 = 25%.', 'Find the increase, divide by the original, then multiply by 100.'],
        ['Country A has an HDI of 0.62 and Country B has an HDI of 0.84. Calculate the difference in HDI.', 0.22, 'index', 0.005, '0.22', 'Difference = 0.84 - 0.62 = 0.22.', 'Subtract the lower HDI from the higher HDI.']
      ],
      choice: ['Evaluate which statement best explains why the HDI is a more useful measure of development than GNI per capita alone.', ['HDI combines health and education with income, giving a broader picture of quality of life', 'HDI only measures the total wealth of a country', 'HDI shows the income of the richest people in a country', 'HDI measures the number of factories in a country'], 0, 'HDI adds life expectancy and education to income, so it measures human development better than GNI per capita alone.', 'Which option mentions health and education as well as income?'],
      written: ['Explain why the Human Development Index (HDI) is a better measure of development than GNI per capita alone. (4 marks)', [
        ['HDI includes life expectancy, which shows health', ['life expectancy', 'health']],
        ['HDI includes education, such as years of schooling', ['education', 'schooling', 'literacy']],
        ['HDI includes GNI per capita, so it still measures income', ['GNI', 'income']],
        ['HDI gives a broader picture of quality of life and combines three factors', ['quality of life', 'broader', 'combines', 'three']],
        ['GNI alone ignores health, education and inequality', ['ignores', 'only income', 'does not show health']]
      ], 4, 'HDI includes life expectancy, which shows the health of the population, and education, measured by years of schooling. It also includes GNI per capita, so it still measures income. By combining these three factors, HDI gives a broader picture of quality of life. GNI per capita alone ignores health and education and can hide inequality.', 'Use each component of HDI as a separate point.', 'Say what HDI includes that GNI per capita misses.'],
      recap: 'Development is measured with economic indicators such as GNI per capita and social indicators such as life expectancy; HDI combines health, education and income into a score from 0 to 1.'
    },
    {
      id: 'development-indicators-limitations', sec: 'p2-economic', sp: ['3.2.2'], diff: 'stretch',
      title: 'Limitations of development indicators',
      summary: 'Learn why single development indicators can be misleading, including averages, inequality and missing factors.',
      teach: 'Development indicators are useful but each has limitations. GNI per capita is an average, so it can hide large inequality between rich and poor people. It also leaves out unpaid work, the informal economy and environmental damage. GDP measures output inside a country, but it can rise because of harmful activities or foreign companies taking profits abroad. HDI is broader than GNI, but it is still a national average; it does not show regional inequality, gender inequality, political freedom or environmental quality. Data can also be out of date, incomplete or collected in different ways, making comparisons difficult. For example, a scatter graph of GNI and life expectancy has anomalies because some countries spend more on healthcare than their income suggests. Geographers therefore use several indicators, maps and graphs together, and look at regional and group differences such as a table of income by region or a population pyramid.',
      examples: [
        'A table shows a country with GNI per capita of $8,000. In the capital, average income is $20,000, while in a rural region it is $2,000. Step 1 describe the national average. Step 2 explain the limitation: the national figure hides a tenfold regional gap. Step 3 suggest a better approach: compare regional data and use a choropleth map of income by region.',
        'A scatter graph shows two countries with the same GNI per capita of $5,000, but life expectancy is 78 in one and 58 in the other. Step 1 identify the anomaly. Step 2 explain it: the first country spends more on healthcare and education, or has less conflict. Step 3 evaluate: income alone cannot explain development; other indicators are needed.',
        'A bar chart compares HDI scores for four countries, but the latest data is five years old. Step 1 describe what the chart shows. Step 2 explain the data limitation: recent economic growth or conflict may have changed the scores. Step 3 evaluate: use newer data and more than one indicator before making a judgement.'
      ],
      terms: [
        ['inequality', 'An unequal distribution of income, wealth or access to services between people or places.', 'unequal'],
        ['informal economy', 'Work that is not officially recorded or taxed, such as street trading and unpaid family work.', 'informal work;shadow economy'],
        ['average', 'A single figure that represents a group, which can hide differences between the highest and lowest values.', 'averages'],
        ['correlation', 'A relationship between two variables, where a change in one is linked to a change in the other.', 'correlations']
      ],
      facts: [
        ['Describe one limitation of using GNI per capita to measure development.', 'it hides inequality between rich and poor;it is only an average;it ignores unpaid and informal work', 'GNI per capita is an average, so it hides inequality and ignores unpaid and informal work.', 'Think about what an average hides.'],
        ['Explain why a national average can give a misleading picture of development.', 'it hides differences between regions and groups;wealthy and poor people are averaged together', 'A national average hides differences between regions and between rich and poor people.', 'Think about inequality inside a country.'],
        ['State one factor that the HDI does not measure.', 'environmental quality;political freedom;gender inequality;regional inequality;human rights', 'HDI does not directly measure environmental quality, political freedom, gender inequality or regional inequality.', 'Think about freedom or the environment.'],
        ['State one reason why development data may be unreliable.', 'data may be out of date;some work is not recorded;different countries collect data differently;incomplete data', 'Data may be old, incomplete or collected differently, and informal work is often not recorded.', 'Think about how data is collected.']
      ],
      calcs: [
        ['A country has a total GNI of $30 billion and a population of 10 million. Calculate GNI per capita.', 3000, 'USD', 1, '3000', 'GNI per capita = 30,000,000,000 / 10,000,000 = $3,000.', 'Divide total GNI by population.'],
        ['In a village, 80% of workers earn $2 per day and 20% earn $10 per day. Calculate the average daily income.', 3.6, 'USD', 0.05, '3.6', 'Average = (0.8 x 2) + (0.2 x 10) = 1.6 + 2.0 = $3.60 per day.', 'Multiply each income by its share, then add.']
      ],
      choice: ['Evaluate which is the most serious limitation of using GNI per capita alone to judge development.', ['It hides inequality because it is only a national average', 'It is always measured in the wrong currency', 'It includes too many social indicators such as education', 'It shows regional differences in too much detail'], 0, 'GNI per capita is a national average, so it hides unequal incomes and regional differences.', 'Which option describes what an average hides?'],
      written: ['Evaluate the usefulness and limitations of using the HDI to compare development between countries. (6 marks)', [
        ['HDI is useful because it combines health, education and income', ['combines', 'health', 'education', 'income', 'three']],
        ['HDI allows easy comparison with a score from 0 to 1', ['compare', 'comparison', 'score', '0 to 1']],
        ['HDI hides inequality inside a country because it is an average', ['average', 'hides inequality', 'regional', 'inequality']],
        ['HDI ignores environmental quality, freedom and gender inequality', ['environment', 'freedom', 'political', 'gender']],
        ['Other indicators and data are needed for a full judgement', ['other indicators', 'several indicators', 'data', 'additional']]
      ], 4, 'HDI is useful because it combines health, education and income and gives a score from 0 to 1, which allows easy comparison between countries. However, HDI hides inequality inside a country because it is a national average and does not show regional or gender differences. It also ignores environmental quality and political freedom. Therefore HDI is a useful starting point, but other indicators and up-to-date data are needed for a full judgement.', 'Give both strengths and weaknesses, then a judgement.', 'Use the command word evaluate: balance usefulness against limits.'],
      recap: 'Development indicators are useful but limited: averages hide inequality, HDI ignores some factors, and data can be old or incomplete.'
    },
    {
      id: 'demographic-transition-model', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'The Demographic Transition Model',
      summary: 'Learn the five stages of the Demographic Transition Model and how birth rates, death rates and population change link to development.',
      teach: 'The Demographic Transition Model (DTM) shows how birth rates and death rates change as a country develops. Stage 1 has high birth and death rates, so population stays low and fluctuating. Stage 2 has falling death rates because of better food, clean water and healthcare, while birth rates stay high, so population grows quickly. Stage 3 has falling birth rates as more women are educated, families move to cities and family planning is used. Stage 4 has low birth and death rates, so population is high and stable. Stage 5 has birth rates below death rates, so population slowly declines and ages. Natural increase is the difference between birth rate and death rate. A population pyramid shows the age and sex structure at each stage: Stage 2 has a wide base, Stage 4 a narrower base, and Stage 5 a top-heavy shape. The DTM is a model, so not every country follows it exactly.',
      examples: [
        'A DTM graph shows birth rate 40 per 1,000 and death rate 15 per 1,000 in Stage 2. Step 1 calculate natural increase: 40 - 15 = 25 per 1,000. Step 2 explain the stage: death rates have fallen due to clean water and medicine, but birth rates are still high. Step 3 describe the graph: the gap between the lines is widest in Stage 2 and early Stage 3.',
        'A population pyramid has a wide base and narrow top. Step 1 describe the shape: many children and few elderly people. Step 2 link it to the DTM: this is typical of Stage 2 or early Stage 3 with high birth rates and lower life expectancy. Step 3 explain a limitation: the model does not show migration, which can change the shape.',
        'A table gives birth rate 12 and death rate 14 per 1,000. Step 1 identify the stage: Stage 5, because deaths exceed births. Step 2 explain why: an ageing population and low birth rates. Step 3 evaluate: countries such as Germany and Japan are close to Stage 5, but migration can slow population decline.'
      ],
      terms: [
        ['birth rate', 'The number of live births per 1,000 people per year.', 'birth rates'],
        ['death rate', 'The number of deaths per 1,000 people per year.', 'death rates'],
        ['natural increase', 'The growth in population when the birth rate is higher than the death rate.', 'natural population growth'],
        ['Demographic Transition Model (DTM)', 'A model showing how birth and death rates change through five stages as a country develops.', 'DTM']
      ],
      facts: [
        ['Describe what happens to birth and death rates in Stage 2 of the DTM.', 'death rate falls while birth rate stays high;death rates fall quickly and birth rates remain high', 'In Stage 2 the death rate falls quickly while the birth rate stays high, so population grows rapidly.', 'Death rate changes first.'],
        ['Explain why the death rate falls in Stage 2.', 'better food and clean water;improved healthcare and medicine;better sanitation', 'Better food, clean water, sanitation and medicine reduce the death rate.', 'Think about health and hygiene.'],
        ['State what happens to population in Stage 5 of the DTM.', 'it slowly declines;birth rate is below death rate;population decreases and ages', 'In Stage 5 the birth rate is below the death rate, so population slowly declines and ages.', 'Compare births and deaths.'],
        ['State one reason why birth rates fall in Stage 3.', 'more women are educated;family planning;urbanisation;children less needed for farm work', 'Birth rates fall as more women are educated, family planning is used and families move to cities.', 'Think about education and city life.']
      ],
      calcs: [
        ['In a country the birth rate is 38 per 1,000 and the death rate is 14 per 1,000. Calculate the natural increase per 1,000.', 24, 'per 1000', 0.1, '24', 'Natural increase = 38 - 14 = 24 per 1,000.', 'Subtract the death rate from the birth rate.'],
        ['A country has 2 million people and a natural increase of 25 per 1,000 per year. How many extra people are added each year?', 50000, 'people', 1, '50000', '25 per 1,000 = 0.025. Extra people = 0.025 x 2,000,000 = 50,000.', 'Convert per 1,000 to a proportion, then multiply by the population.']
      ],
      choice: ['Evaluate why birth rates fall in Stage 3 of the Demographic Transition Model.', ['More women are educated, family planning is available and families move to cities', 'Death rates suddenly rise because of war and famine', 'There are no hospitals and no clean water', 'The government forces every family to have ten children'], 0, 'In Stage 3 birth rates fall because more women are educated, family planning is available, children cost more in cities and infant mortality is lower.', 'Which option explains lower birth rates?'],
      written: ['Explain why population grows rapidly in Stages 2 and 3 of the Demographic Transition Model. (4 marks)', [
        ['In Stage 2 death rates fall because of clean water, food and medicine', ['death rate', 'clean water', 'medicine', 'healthcare', 'food']],
        ['Birth rates stay high in Stage 2 because families need workers and children', ['birth rate', 'birth rates', 'children', 'workers']],
        ['The gap between birth and death rates creates natural increase', ['natural increase', 'gap', 'more births than deaths']],
        ['In Stage 3 death rates stay low while birth rates begin to fall', ['Stage 3', 'death rates stay low', 'birth rates begin to fall', 'birth rate falls']],
        ['Population grows because births still exceed deaths', ['births still exceed deaths', 'birth rate is higher', 'natural increase continues']]
      ], 4, 'In Stage 2 death rates fall because of clean water, better food, sanitation and medicine. Birth rates stay high because families need children for work and support. The gap between birth and death rates creates natural increase, so population grows quickly. In Stage 3 death rates stay low while birth rates begin to fall as women are educated and family planning is used. Births still exceed deaths, so population continues to grow, but more slowly.', 'Explain each stage separately and link to natural increase.', 'Use the gap between the birth and death rates.'],
      recap: 'The DTM shows birth and death rates falling at different times as countries develop; the widening and narrowing gap between them drives natural increase.'
    },
    {
      id: 'uneven-development-causes', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'Causes of uneven development',
      summary: 'Learn the physical, economic, historical and political causes of the global development gap.',
      teach: 'Uneven development means some countries and regions are richer and more developed than others. Physical causes include climate (drought, unreliable rainfall or extreme cold), natural hazards that destroy infrastructure, poor soil, disease and being landlocked, which makes trade harder. Economic causes include a narrow reliance on primary products such as cocoa, coffee or oil, whose prices fluctuate; a trade deficit when imports cost more than exports; heavy national debt; and low investment. Historical causes include colonialism, when European powers took resources and drew borders, leaving some countries dependent on exporting raw materials. Political causes include conflict, corruption, weak government and poor infrastructure. A world map of GNI per capita and a scatter graph of export type against income help show these patterns. Explaining uneven development requires linking physical and human causes rather than choosing only one.',
      examples: [
        'A map shows that many low-income countries are landlocked in sub-Saharan Africa. Step 1 describe the pattern. Step 2 explain: being landlocked means trade must cross neighbouring countries, so transport costs are higher and exports are harder. Step 3 evaluate: some landlocked countries, such as Switzerland, are wealthy, so location is only one cause.',
        'A line graph tracks the world price of coffee from $3.00 to $1.40 per kg over ten years. Step 1 describe the fall. Step 2 explain the effect on a country that exports coffee: income drops while the cost of imported fuel and machinery stays high, causing a trade deficit. Step 3 evaluate: countries that process or manufacture their own goods keep more value.',
        'A historical map shows colonial borders in Africa cutting across ethnic groups. Step 1 describe the pattern. Step 2 explain the legacy: colonists built ports and railways to export raw materials, not to connect local markets, and borders later contributed to conflict. Step 3 evaluate: colonialism is a long-term cause, but current corruption and conflict also matter.'
      ],
      terms: [
        ['uneven development', 'The unequal level of development between different countries or regions.', 'development gap'],
        ['colonialism', 'The control of one country by another, often involving the extraction of resources and labour.', 'colonial'],
        ['primary product', 'A raw material such as a mineral, crop or timber that has not been processed into a finished good.', 'primary products'],
        ['landlocked', 'Surrounded by land, with no coastline of its own, making trade by sea harder.', 'land-locked']
      ],
      facts: [
        ['Describe one physical cause of uneven development.', 'poor climate or unreliable rainfall;natural hazards;poor soil;landlocked location;disease', 'Physical causes include poor climate, natural hazards, poor soil, disease and being landlocked.', 'Think about climate and location.'],
        ['Explain how colonialism contributed to uneven development.', 'resources were taken and economies left dependent on raw materials;borders divided groups;little investment in local industry', 'Colonial powers extracted resources and left many economies dependent on exporting raw materials, with little local industry.', 'Think about what colonial powers built and took.'],
        ['State one economic cause of uneven development.', 'reliance on primary products;trade deficit;heavy debt;low investment', 'Economic causes include reliance on primary products, a trade deficit, debt and low investment.', 'Think about trade and money.'],
        ['Explain why reliance on one primary product can slow development.', 'prices fluctuate and fall;income is unstable;little value is added in the country', 'Prices of primary products fluctuate, so income is unstable and little value is added inside the country.', 'Think about price changes on a graph.']
      ],
      calcs: [
        ['A country spends $12 billion on imports and earns $8 billion from exports. Calculate its trade deficit.', 4, 'USD billion', 0.1, '4', 'Trade deficit = 12 - 8 = $4 billion.', 'Subtract exports from imports.'],
        ['The price of a tonne of copper falls from $2,000 to $1,500. Calculate the percentage fall.', 25, '%', 0.1, '25', 'Fall = 500. Percentage fall = 500 / 2,000 x 100 = 25%.', 'Find the fall, divide by the original price.']
      ],
      choice: ['Evaluate which cause is most likely to keep a country dependent on low-value exports.', ['A colonial legacy that left it exporting raw materials without local processing', 'A large coastline with good ports', 'High spending on universities and research', 'A diversified economy with strong manufacturing and services'], 0, 'A colonial legacy can leave a country exporting raw materials without processing them, so it gains little value and stays dependent.', 'Which option describes a historical cause of dependency?'],
      written: ['Explain why the global development gap is caused by both physical and human factors. (6 marks)', [
        ['Physical causes include poor climate, unreliable rainfall or natural hazards', ['climate', 'rainfall', 'drought', 'natural hazards']],
        ['Landlocked countries face high transport costs', ['landlocked', 'transport costs', 'no coastline']],
        ['Colonialism left countries dependent on primary products', ['colonialism', 'colonial', 'primary products', 'raw materials']],
        ['Economic causes include debt, trade deficits and low investment', ['debt', 'trade deficit', 'investment', 'trade']],
        ['Conflict, corruption and weak infrastructure also slow development', ['conflict', 'corruption', 'infrastructure', 'government']],
        ['Physical and human causes together create uneven development', ['together', 'both', 'combination', 'uneven']]
      ], 4, 'Physical causes include poor climate, unreliable rainfall, droughts and natural hazards, while landlocked countries face high transport costs. Human causes include colonialism, which left many countries dependent on primary products, and economic problems such as debt, trade deficits and low investment. Conflict, corruption and weak infrastructure also slow development. These physical and human causes often happen together and create uneven development.', 'Organise into physical and human causes, with examples.', 'Include both sides and link them together.'],
      recap: 'Uneven development is caused by physical factors such as climate and location and human factors such as colonialism, trade dependence, debt, conflict and weak infrastructure.'
    },
    {
      id: 'uneven-development-consequences', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'Consequences of uneven development',
      summary: 'Learn the social and economic consequences of uneven development, including health, education, income and migration.',
      teach: 'Uneven development creates wide differences in quality of life. In poorer countries and regions, people often have lower life expectancy, higher infant mortality, poorer nutrition and less access to clean water, sanitation, healthcare and education. Many workers are in low-paid informal jobs or subsistence farming, and children may leave school to work. Housing can be overcrowded with poor services, and women and girls often have fewer opportunities. Poor regions may lose skilled workers through migration to richer areas or countries, which is called the brain drain, while richer regions receive more investment. These differences can be shown on a world map of infant mortality, a scatter graph of income against life expectancy, or a table comparing indicators. Uneven development within a country, for example between a wealthy city and a rural region, can cause migration, overcrowding and political tension.',
      examples: [
        'A world map of infant mortality shades countries from light to dark. Step 1 describe the pattern: the highest rates are mostly in sub-Saharan Africa and South Asia. Step 2 explain: these regions have less access to clean water, vaccines and maternal healthcare. Step 3 evaluate: the map hides differences inside countries and shows national averages only.',
        'A table compares two regions of the same country: Region A has life expectancy 78, literacy 96% and 90% access to clean water; Region B has life expectancy 60, literacy 55% and 40% access to clean water. Step 1 identify the gap. Step 2 explain the consequences: children in Region B are more likely to miss school and become ill. Step 3 link to migration: skilled workers leave Region B for Region A, causing a brain drain.',
        'A population pyramid for an LIC has a very wide base. Step 1 describe the shape: high birth rates and a young population. Step 2 explain the consequence: many children need school places and clinics, so the government faces pressure on services. Step 3 evaluate: a young population can become a future workforce if education and jobs are provided.'
      ],
      terms: [
        ['infant mortality rate', 'The number of deaths of children under one year old per 1,000 live births.', 'infant mortality'],
        ['life expectancy', 'The average number of years a person is expected to live.', 'life expectancy at birth'],
        ['absolute poverty', 'When a person lacks the basic needs for survival, such as food, clean water, shelter and healthcare.', 'extreme poverty'],
        ['brain drain', 'The loss of skilled and educated workers who migrate from poorer areas to richer ones.', 'human capital flight']
      ],
      facts: [
        ['Describe one social consequence of uneven development.', 'lower life expectancy;higher infant mortality;poor education;lack of clean water;poor housing', 'Uneven development can cause lower life expectancy, higher infant mortality and poor access to education and clean water.', 'Think about health and schooling.'],
        ['Explain why infant mortality is often higher in LICs.', 'less access to clean water and healthcare;poor nutrition;lack of vaccines and hospitals', 'Infant mortality is higher where there is less clean water, poor nutrition and limited healthcare and vaccines.', 'Think about what babies need to survive.'],
        ['State one economic consequence of uneven development.', 'low-paid jobs;poverty;unemployment;brain drain;low investment', 'Economic consequences include low-paid jobs, poverty, unemployment and a brain drain.', 'Think about work and income.'],
        ['State what is meant by the brain drain.', 'skilled workers leave poorer areas for richer ones;loss of educated workers through migration', 'The brain drain is the loss of skilled and educated workers who migrate from poorer to richer areas.', 'Think about who leaves and where they go.']
      ],
      calcs: [
        ['An infant mortality rate is 80 per 1,000 live births. How many infant deaths are expected in 250,000 births?', 20000, 'deaths', 1, '20000', '80 per 1,000 = 0.08. Deaths = 0.08 x 250,000 = 20,000.', 'Convert per 1,000 to a proportion, then multiply by births.'],
        ['Country A has life expectancy 72 years and Country B has 54 years. Calculate the difference.', 18, 'years', 0.1, '18', 'Difference = 72 - 54 = 18 years.', 'Subtract the lower value from the higher value.']
      ],
      choice: ['Evaluate which is the most serious social consequence of uneven development.', ['High infant mortality caused by limited clean water and healthcare', 'Higher wages and longer lives', 'More access to universities and hospitals', 'Lower birth rates and an older population'], 0, 'High infant mortality is a serious consequence because it reflects poor clean water, nutrition and healthcare and means families lose children.', 'Which option describes a preventable health problem?'],
      written: ['Explain how uneven development affects the quality of life of people in poorer countries. (4 marks)', [
        ['Lower life expectancy and higher infant mortality', ['life expectancy', 'infant mortality', 'health']],
        ['Poor access to clean water, sanitation and healthcare', ['clean water', 'sanitation', 'healthcare']],
        ['Limited education and lower literacy', ['education', 'schooling', 'literacy']],
        ['Low-paid work, poverty and poor housing', ['low-paid', 'poverty', 'housing', 'income']],
        ['Skilled workers migrate away, causing a brain drain', ['brain drain', 'migrate', 'skilled workers']]
      ], 4, 'In poorer countries uneven development lowers life expectancy and raises infant mortality because people have less clean water, sanitation and healthcare. Many children receive limited education, which lowers literacy and limits their future jobs. Adults often work in low-paid jobs, live in poor housing and face poverty. Skilled workers may migrate away, causing a brain drain that makes it harder for the country to develop.', 'Use health, education, income and housing as separate points.', 'Say what the consequence is and why it lowers quality of life.'],
      recap: 'Uneven development causes lower life expectancy, higher infant mortality, poorer education and housing, low-paid work and a brain drain from poorer areas.'
    },
    {
      id: 'reducing-development-gap-strategies', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'Strategies for reducing the development gap',
      summary: 'Learn how tourism, aid, intermediate technology, fair trade, microfinance and debt relief can reduce the development gap.',
      teach: 'There are several strategies to reduce the development gap. Tourism can bring foreign currency and create jobs in hotels, transport and crafts, especially in countries with wildlife and coastlines. Aid is money, food, equipment or expertise given by governments (bilateral or multilateral) or NGOs to poorer countries; it can be emergency or long-term development aid. Intermediate technology uses simple, affordable tools and local materials, such as solar cookers, biogas plants or drip irrigation, so local people can build and repair them. Fairtrade guarantees farmers a minimum price and a premium for community projects. Microfinance gives small loans to people who cannot get bank loans, often to women starting small businesses. Debt relief cancels or reduces repayments so money can be spent on health and education. Each strategy has strengths and limitations; geographers evaluate which is sustainable, who benefits and whether it reduces dependence. A line graph of poverty or a table of aid projects can show their impact.',
      examples: [
        'A line graph shows the share of people in extreme poverty in a country falling from 40% to 18% over 15 years while fair trade exports and microfinance expanded. Step 1 describe the trend. Step 2 explain: higher farm incomes and small loans may help families pay for school fees and food. Step 3 evaluate: the fall cannot be linked to one strategy alone because economic growth and aid also changed.',
        'A table compares two aid projects: Project A is a large dam funded by a foreign government and tied to buying foreign equipment; Project B is a set of community water pumps built and maintained by local people. Step 1 compare costs and local jobs. Step 2 explain: Project B is bottom-up, so money stays local and repairs are possible. Step 3 evaluate: the dam may generate more electricity, but it displaces people and creates debt, so the best choice depends on local needs.',
        'A map marks fair trade cooperatives in a coffee-growing region. Step 1 describe the distribution. Step 2 explain the benefit: farmers receive a minimum price even when world prices fall, plus a premium used for schools and clinics. Step 3 evaluate: only a small share of global coffee is fair trade and certification costs can exclude the poorest farmers.'
      ],
      terms: [
        ['aid', 'Money, food, equipment or expertise given to poorer countries to help them develop or recover from disasters.', 'development aid'],
        ['fair trade', 'A trading system that gives producers a guaranteed minimum price and a premium for community development.', 'fairtrade system'],
        ['standard of living', 'The level of income, goods and services available to a person or household.', 'living standards'],
        ['development strategy', 'A planned approach used by governments or organisations to improve economic and social development.', 'development strategies']
      ],
      facts: [
        ['Describe how fair trade helps farmers.', 'it guarantees a minimum price and a premium for community projects;minimum price;premium', 'Fair trade guarantees farmers a minimum price and pays a premium for community projects.', 'Think about price and premium.'],
        ['Explain how tourism can reduce the development gap.', 'tourism creates jobs and brings foreign currency;income for local businesses;taxes for government', 'Tourism creates jobs, brings foreign currency and supports local businesses and government taxes.', 'Think about jobs and foreign money.'],
        ['State one way aid can help a country develop.', 'builds schools and hospitals;provides clean water;trains teachers;improves infrastructure', 'Aid can build schools, hospitals and clean water systems and train teachers.', 'Think about services and infrastructure.'],
        ['Explain one drawback of aid.', 'it can create dependency;corruption may waste money;tied aid benefits the donor;projects may not be sustainable', 'Aid can create dependency, be wasted by corruption, be tied to donor goods or fail to be sustainable.', 'Think about long-term problems.']
      ],
      calcs: [
        ['A fair trade cooperative sells 20,000 kg of coffee and receives a premium of $1.50 per kg. How much premium money does it receive?', 30000, 'USD', 1, '30000', 'Premium = 20,000 x 1.50 = $30,000.', 'Multiply the quantity by the premium per kg.'],
        ['A donor gives $5 billion in aid to a country with a population of 50 million. How much aid is that per person?', 100, 'USD', 0.5, '100', 'Aid per person = 5,000,000,000 / 50,000,000 = $100.', 'Divide total aid by the population.']
      ],
      choice: ['Evaluate which strategy is most likely to reduce poverty in a sustainable way.', ['Fair trade and microfinance that raise local incomes and build skills', 'One emergency food shipment with no follow-up', 'A large loan tied to buying foreign equipment', 'A project that employs only foreign workers'], 0, 'Fair trade and microfinance raise local incomes and build skills and businesses, so the benefits can last and do not create dependence.', 'Which option builds lasting local income and skills?'],
      written: ['Evaluate the effectiveness of different strategies used to reduce the development gap. (9 marks)', [
        ['Tourism creates jobs and foreign currency but can be seasonal and cause leakage', ['tourism', 'jobs', 'foreign currency', 'leakage', 'seasonal']],
        ['Aid can build health, education and infrastructure but may create dependency or corruption', ['aid', 'dependency', 'corruption', 'schools', 'hospitals']],
        ['Intermediate technology is affordable and uses local materials and skills', ['intermediate technology', 'local materials', 'affordable', 'repair']],
        ['Fair trade and microfinance raise incomes and support small businesses', ['fair trade', 'microfinance', 'minimum price', 'small loans', 'income']],
        ['Evaluation: long-term strategies that build skills and reduce dependence are more sustainable, but the best mix depends on local needs', ['long-term', 'sustainable', 'dependence', 'local needs', 'best mix', 'judgement']]
      ], 4, 'Tourism creates jobs and brings foreign currency, but work can be seasonal and profits can leak abroad. Aid can build schools, hospitals and infrastructure, but it can create dependency or be lost to corruption. Intermediate technology is affordable, uses local materials and can be repaired locally, which builds skills. Fair trade guarantees a minimum price and microfinance provides small loans for businesses, raising incomes. Long-term strategies that build skills and reduce dependence are more sustainable, but the best mix depends on local needs and good governance.', 'Cover several strategies, give strengths and limits, then judge.', 'Evaluate which strategies are sustainable, not just which give quick help.'],
      recap: 'The development gap can be reduced by tourism, aid, intermediate technology, fair trade, microfinance and debt relief; each has strengths and limitations.'
    },
    {
      id: 'kenya-tourism-case-study', sec: 'p2-economic', sp: ['3.2.2'], diff: 'stretch',
      title: 'Kenya tourism case study: growth, impacts and ecotourism',
      summary: 'LIC/NEE tourism case study: Kenya location, causes of tourism growth, economic, social and environmental effects, and sustainable management.',
      caseStudy: true, rich: true, caseStudyName: 'Kenya tourism (NEE)',
      teach: 'Location: Kenya is a newly emerging economy (NEE) in East Africa, on the Indian Ocean coast, with the capital Nairobi and famous wildlife areas such as the Masai Mara, Amboseli and Tsavo national parks. Causes: tourism grew because of wildlife safaris, beautiful beaches, dramatic landscapes such as Mount Kenya, warm climate, Maasai culture, good flight links, national parks and government marketing. International arrivals reached about 1.8 million before 2020. Tourism is one of Kenya\'s largest foreign exchange earners and supports over a million jobs directly and indirectly. Effects: positive effects include jobs in hotels, guiding, transport and crafts, foreign currency, tax revenue, infrastructure and money for conservation and anti-poaching. The multiplier effect supports local suppliers. Negative effects include leakage of profits to foreign tour companies, seasonal and low-paid work, water shortages and waste near lodges, disturbance to wildlife, land conflicts with local communities and falling numbers during drought or terrorism alerts. Responses: Kenya encourages eco-tourism and community conservancies where local people manage land and receive a share of fees; safari lodges use solar power and recycle water; park fees fund conservation; the government markets Kenya as a destination and limits visitor numbers in fragile areas. Management can reduce harm, but tourism remains vulnerable to climate and global events. Use the map of parks and a graph of visitor numbers in your answers.',
      examples: [
        'Location and growth graph. Step 1 locate Kenya on a map of East Africa and mark Nairobi, Mombasa, the Masai Mara and the Indian Ocean. Step 2 describe a line graph showing visitor numbers rising from about 1 million to 1.8 million before 2020, with a sharp fall during the pandemic. Step 3 explain: wildlife, beaches and marketing caused growth, while global events cause sudden falls.',
        'Effects table. Step 1 list positives: jobs, foreign currency, taxes, conservation, improved roads and airports. Step 2 list negatives: leakage, seasonal low pay, water use, litter, wildlife disturbance and land conflict. Step 3 explain why the balance differs between a luxury lodge owned abroad and a community conservancy owned locally.',
        '9-mark structure. Point: tourism has helped Kenya develop. Evidence: over a million jobs and wildlife conservation funded by park fees. Explain: visitor spending creates a multiplier effect for local businesses. Link: however, leakage and low pay limit benefits. Judgement: community eco-tourism is more sustainable than mass tourism.'
      ],
      terms: [
        ['tourism', 'Travel for pleasure, and the industries that provide transport, accommodation, attractions and services for visitors.', 'tourist industry'],
        ['ecotourism', 'Responsible tourism that protects the environment, supports local communities and educates visitors.', 'eco-tourism'],
        ['multiplier effect', 'The way money spent in an economy creates extra jobs and income as it is spent again by local businesses.', 'tourism multiplier'],
        ['leakage', 'Money that leaves a host country because profits are taken by foreign companies or goods are imported.', 'economic leakage;leakages']
      ],
      facts: [
        ['Describe where tourism is concentrated in Kenya.', 'around wildlife national parks such as the Masai Mara;the coast around Mombasa;Amboseli and Tsavo', 'Tourism is concentrated around wildlife parks such as the Masai Mara and Amboseli and along the Indian Ocean coast near Mombasa.', 'Think about wildlife and beaches.'],
        ['Explain why tourism grew in Kenya.', 'wildlife safaris and beaches;good flight links and marketing;national parks;warm climate and culture', 'Tourism grew because of wildlife safaris, beaches, national parks, good flight links and government marketing.', 'Think about what visitors come to see.'],
        ['State one positive effect of tourism on Kenya.', 'creates jobs;brings foreign currency;funds conservation;taxes for infrastructure', 'Tourism creates jobs, brings foreign currency and funds conservation and infrastructure.', 'Think about employment and money.'],
        ['State one negative effect of tourism on Kenya.', 'leakage of profits;seasonal low-paid work;water shortages;litter;disturbance to wildlife;land conflicts', 'Negative effects include leakage, seasonal low-paid work, water shortages, litter and disturbance to wildlife.', 'Think about pressure on land and water.']
      ],
      calcs: [
        ['Kenya received 1.8 million international visitors who spent an average of $1,000 each. Calculate total visitor spending.', 1800, 'USD million', 5, '1800', 'Total = 1,800,000 x 1,000 = $1,800,000,000 = $1,800 million.', 'Multiply visitors by average spending, then convert to USD million.'],
        ['A community conservancy charges 6,000 visitors a year a conservation fee of $120. How much does it collect?', 720000, 'USD', 10, '720000', 'Fee income = 6,000 x 120 = $720,000.', 'Multiply visitors by the fee.']
      ],
      choice: ['Evaluate the best way for Kenya to make tourism more sustainable.', ['Support community ecotourism that limits visitor numbers and shares fees with local people', 'Build as many large hotels as possible along the coast', 'Encourage visitors to go on off-road safaris through wildlife areas', 'Import all food and staff so lodges are cheaper to run'], 0, 'Community ecotourism limits pressure on wildlife and shares income with local people, making tourism more sustainable.', 'Choose the option that protects wildlife and benefits local people.'],
      written: ['Evaluate the extent to which tourism has been beneficial for Kenya. (9 marks)', [
        ['Location and causes: Kenya in East Africa; wildlife, beaches, parks and marketing drive tourism', ['kenya', 'east africa', 'wildlife', 'beaches', 'masai mara', 'parks']],
        ['Economic benefits: jobs, foreign currency, taxes and the multiplier effect', ['jobs', 'foreign currency', 'taxes', 'multiplier']],
        ['Social and environmental benefits: conservation, anti-poaching, infrastructure and local incomes', ['conservation', 'anti-poaching', 'infrastructure', 'local incomes']],
        ['Negative effects: leakage, seasonal low pay, water shortages, litter and wildlife disturbance', ['leakage', 'seasonal', 'water shortages', 'litter', 'disturbance']],
        ['Evaluation: eco-tourism and community conservancies reduce damage but tourism remains vulnerable to global events', ['eco-tourism', 'ecotourism', 'community conservancies', 'vulnerable', 'pandemic', 'balanced']]
      ], 4, 'Kenya in East Africa attracts visitors through wildlife in the Masai Mara, beaches and national parks, which generate jobs, foreign currency and taxes. Visitor spending creates a multiplier effect and park fees fund conservation and anti-poaching, while roads and airports improve. However, tourism also causes leakage when foreign companies take profits, seasonal low-paid work, water shortages, litter and disturbance to wildlife. Community conservancies and eco-tourism reduce these harms by sharing fees with local people, but tourism remains vulnerable to global events and climate. Overall tourism is beneficial but needs careful management to be sustainable.', 'Use point, evidence, explain and link for both benefits and costs.', 'Finish with a judgement on whether benefits outweigh costs.'],
      recap: 'Kenya tourism has grown because of wildlife, beaches and parks; it creates jobs and conservation income but causes leakage, seasonal work and environmental pressure, so eco-tourism and community conservancies are used.'
    },
    {
      id: 'aid-types-impacts', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'Types of aid and their impacts',
      summary: 'Learn bilateral, multilateral, emergency and long-term aid, plus tied aid and NGO aid, and evaluate their impacts.',
      teach: 'Aid is money, food, equipment or expertise given to poorer countries. Bilateral aid is given directly by one government to another; it can build roads, schools and hospitals but may be tied to buying goods from the donor country. Multilateral aid comes through organisations such as the World Bank, the United Nations or the World Health Organization, which pool money from many countries. Emergency aid gives immediate help after disasters such as droughts, floods or earthquakes. Long-term development aid funds education, health, water and infrastructure so people can support themselves. NGO aid, such as from Oxfam or WaterAid, is often small-scale, bottom-up and focused on local communities. Tied aid benefits the donor because the money is spent on its own companies and goods. Aid can reduce poverty and improve health, but it may create dependency, be affected by corruption, be unevenly distributed or create debt if given as loans. A map of aid flows or a table comparing projects helps evaluate which type is most useful.',
      examples: [
        'A map shows aid flows from the UK to countries in Africa and Asia. Step 1 describe the pattern: aid goes to many low-income countries, especially in Africa. Step 2 classify: government-to-government projects are bilateral, while money sent through the World Bank is multilateral. Step 3 evaluate: bilateral aid can be quicker and tied to donor trade, while multilateral aid may be better coordinated.',
        'A table compares two projects: Project A provides food parcels immediately after a drought; Project B trains farmers in drought-resistant crops and builds a well. Step 1 explain: A is emergency aid, B is long-term development aid. Step 2 state the strengths: A saves lives now, B reduces future vulnerability. Step 3 evaluate: both are needed, but B is more sustainable once the emergency is over.',
        'A bar chart shows NGO aid spent on small water projects compared with a large government dam. Step 1 describe the costs. Step 2 explain the difference: NGO aid is bottom-up and community-managed, while the dam is top-down and may displace people. Step 3 evaluate: the dam may provide more electricity, but local water projects benefit more households directly.'
      ],
      terms: [
        ['bilateral aid', 'Aid given directly by one government to another government.', 'bilateral'],
        ['multilateral aid', 'Aid given through international organisations such as the World Bank or United Nations, funded by many countries.', 'multilateral'],
        ['non-governmental organisation (NGO)', 'A voluntary or non-profit organisation, such as Oxfam or WaterAid, that works on development or emergency projects.', 'NGO;NGOs'],
        ['tied aid', 'Aid that must be spent on goods or services from the donor country.', 'tied']
      ],
      facts: [
        ['Describe what is meant by bilateral aid.', 'aid from one government directly to another government;government to government aid', 'Bilateral aid is given directly by one government to another government.', 'Two governments are involved.'],
        ['Explain the difference between emergency aid and long-term development aid.', 'emergency aid gives immediate help after a disaster;long-term aid builds schools health and water so people can support themselves', 'Emergency aid gives immediate help after a disaster, while long-term aid builds services and skills so people can support themselves.', 'Think about timing and purpose.'],
        ['State one advantage of NGO aid.', 'it is bottom-up and involves local people;small-scale and focused on communities;local skills and participation', 'NGO aid is often bottom-up, small-scale and involves local people, so it targets real needs.', 'Think about local involvement.'],
        ['Explain why tied aid can be a problem for a recipient country.', 'the money must be spent on donor goods;local suppliers may lose out;it benefits the donor more than the recipient', 'Tied aid must be spent on donor goods, so local suppliers may lose out and the donor benefits.', 'Think about where the money is spent.']
      ],
      calcs: [
        ['A donor gives $50 million in tied aid. 30% must be spent on goods from the donor country. How much is that?', 15, 'USD million', 0.1, '15', 'Tied spending = 30% of 50 = 15, so $15 million.', 'Find 30% of $50 million.'],
        ['A country receives $2 billion of development aid and has 40 million people. How much aid per person is that?', 50, 'USD', 0.5, '50', 'Aid per person = 2,000,000,000 / 40,000,000 = $50.', 'Divide total aid by the population.']
      ],
      choice: ['Evaluate which type of aid is most likely to help a community become independent in the long term.', ['Bottom-up NGO aid that trains local people and uses local materials', 'A one-off emergency food delivery', 'Tied aid that must buy goods from the donor country', 'A large loan that must be repaid with interest'], 0, 'Bottom-up NGO aid builds local skills, services and confidence, so communities can become more independent in the long term.', 'Which option builds lasting local capacity?'],
      written: ['Evaluate the effectiveness of aid as a way of reducing the development gap. (6 marks)', [
        ['Aid can improve health, education and infrastructure', ['health', 'education', 'schools', 'hospitals', 'infrastructure']],
        ['Emergency aid saves lives after disasters', ['emergency', 'saves lives', 'disaster']],
        ['Long-term bottom-up aid builds skills and reduces dependency', ['long-term', 'bottom-up', 'skills', 'dependency']],
        ['Aid can create dependency, be lost to corruption or be tied to donor goods', ['dependency', 'corruption', 'tied']],
        ['Effectiveness depends on good governance and involving local people', ['governance', 'local people', 'local involvement', 'leadership']]
      ], 4, 'Aid can improve health, education and infrastructure, and emergency aid saves lives after disasters. Long-term bottom-up aid can build skills and reduce dependency by involving local people. However, aid can create dependency, be lost to corruption or be tied to donor goods. Its effectiveness depends on good governance and on local people having a say in projects.', 'Give benefits and problems, then a judgement.', 'Use the command word evaluate to weigh up both sides.'],
      recap: 'Aid can be bilateral, multilateral, emergency, long-term or NGO-led; it can improve lives but may create dependency, tied spending or corruption.'
    },
    {
      id: 'intermediate-technology', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'Intermediate technology and bottom-up development',
      summary: 'Learn how intermediate technology uses simple, affordable and locally repairable tools to support bottom-up development.',
      teach: 'Intermediate technology, also called appropriate technology, is simple, affordable technology that uses local materials and skills. It is designed to be built, used and repaired by local people without expensive imported parts or expert engineers. Examples include solar cookers, biogas plants that turn animal dung into cooking gas, drip irrigation using cheap pipes, treadle water pumps, rainwater harvesting and small wind turbines. Intermediate technology supports bottom-up development because decisions and benefits stay with local communities rather than governments or large companies. It can create local jobs, reduce fuel costs, improve health by reducing smoke and provide cleaner water or energy. A photograph or diagram of a biogas plant can show how it works, and a table can compare its cost with a high-technology alternative. Intermediate technology is not always the answer: it may not generate enough power for large industries, and some technologies still need training, maintenance and initial funding. Geographers evaluate it alongside aid, fair trade and microfinance as a way to reduce poverty.',
      examples: [
        'A table compares an imported electric pump costing $3,000 with a local treadle pump costing $150. Step 1 calculate the cost difference: 95% cheaper. Step 2 explain the advantage: local people can build, buy and repair the treadle pump with local materials. Step 3 evaluate: the electric pump moves more water, so it may suit a large farm, but the treadle pump is more accessible to poor farmers.',
        'A diagram of a biogas plant shows dung and water entering a sealed tank, gas collected in a pipe and used for cooking, and the residue used as fertiliser. Step 1 describe the process. Step 2 explain the benefits: less firewood is needed, smoke is reduced and waste becomes fertiliser. Step 3 evaluate: the plant needs cattle, water and regular maintenance, so some households may struggle.',
        'A photograph shows solar panels on a village clinic roof. Step 1 identify what the technology does: it provides electricity for lights and vaccine fridges. Step 2 explain why it is intermediate: panels are small, and local technicians are trained to maintain them. Step 3 evaluate: initial cost is high, but running costs are low and health services improve.'
      ],
      terms: [
        ['intermediate technology', 'Simple, affordable technology that uses local materials and can be built and repaired by local people.', 'appropriate technology'],
        ['bottom-up development', 'Development led by local people and communities, meeting local needs and using local skills.', 'bottom-up'],
        ['sustainability', 'Meeting the needs of people today without harming the ability of future generations to meet their needs.', 'sustainable'],
        ['top-down development', 'Large-scale development planned and controlled by governments or international organisations, with little local input.', 'top-down']
      ],
      facts: [
        ['Describe what is meant by intermediate technology.', 'simple affordable technology using local materials and skills;technology local people can build and repair;appropriate technology', 'Intermediate technology is simple, affordable technology that uses local materials and can be built and repaired locally.', 'Think about cost, materials and repairs.'],
        ['Explain why using local materials is important for intermediate technology.', 'they are cheap and available;local people can repair and maintain it;money stays in the local economy', 'Local materials are cheap and available, so people can repair the technology and money stays local.', 'Think about cost and repairs.'],
        ['State one example of intermediate technology.', 'solar cooker;biogas plant;drip irrigation;treadle pump;rainwater harvesting', 'Examples include solar cookers, biogas plants, drip irrigation, treadle pumps and rainwater harvesting.', 'Think of simple devices used in rural areas.'],
        ['Explain how intermediate technology can reduce poverty.', 'creates local jobs and skills;reduces costs;improves health and water supply;local people can repair it', 'It creates local jobs and skills, reduces costs and improves health and water supply, so communities can improve their lives.', 'Link the technology to jobs, health and money.']
      ],
      calcs: [
        ['A high-tech water pump costs $3,000 and an intermediate treadle pump costs $150. Calculate the percentage saved by choosing the treadle pump.', 95, '%', 0.1, '95', 'Saving = 3,000 - 150 = 2,850. Percentage saved = 2,850 / 3,000 x 100 = 95%.', 'Find the saving, divide by the original cost.'],
        ['A charity buys 200 intermediate water pumps at $150 each. Calculate the total cost.', 30000, 'USD', 1, '30000', 'Total cost = 200 x 150 = $30,000.', 'Multiply the number of pumps by the cost of one.']
      ],
      choice: ['Evaluate why intermediate technology is often more suitable than high technology for rural communities in LICs.', ['It is affordable, uses local materials and can be repaired and maintained locally', 'It always produces more electricity than a power station', 'It requires expensive imported parts and foreign engineers', 'It is only available in large cities'], 0, 'Intermediate technology is affordable, uses local materials and can be repaired locally, so it suits rural communities with little money or infrastructure.', 'Which option stresses cost and local repair?'],
      written: ['Explain how intermediate technology can support bottom-up development. (4 marks)', [
        ['It is affordable and uses local materials', ['affordable', 'local materials', 'cheap']],
        ['Local people can build and repair it, creating local skills and jobs', ['build', 'repair', 'skills', 'jobs']],
        ['It meets local needs such as clean water, energy or food', ['local needs', 'clean water', 'energy', 'food']],
        ['Money and decisions stay in the local community', ['money stays', 'local community', 'local control', 'bottom-up']],
        ['It is sustainable because it does not depend on expensive imports', ['sustainable', 'imports', 'does not depend', 'lasting']]
      ], 4, 'Intermediate technology is affordable and uses local materials, so local people can build and repair it, creating local skills and jobs. It meets local needs such as clean water, energy or food, and money and decisions stay in the local community. It is sustainable because it does not depend on expensive imports or foreign experts.', 'Explain each link: affordable, local skills, local needs, money stays local.', 'Tie each point back to bottom-up development.'],
      recap: 'Intermediate technology is simple, affordable and locally repairable; it supports bottom-up development by creating local jobs, skills and services.'
    },
    {
      id: 'fairtrade-microfinance-debt-relief', sec: 'p2-economic', sp: ['3.2.2'], diff: 'stretch',
      title: 'Fair trade, microfinance and debt relief',
      summary: 'Learn how fair trade, microfinance and debt relief work and evaluate their strengths and limitations for development.',
      teach: 'Fair trade is a trading system that gives producers, especially small farmers, a guaranteed minimum price and an extra premium for community projects. The Fairtrade label lets consumers choose products such as coffee, cocoa, bananas and cotton that meet these standards. Prices are more stable when world prices fall, and cooperatives can invest premiums in schools, clinics and clean water. However, Fairtrade is a small share of the global market and certification fees can exclude the poorest farmers. Microfinance gives small loans, savings and insurance to people who lack collateral for normal bank loans, often women starting small businesses such as market stalls or sewing. Repayment rates are often high because loans are small and local, but interest rates can be high and some borrowers struggle. Debt relief cancels or reduces a country debt repayment so the government can spend money on health and education. It can free up funds, but may damage lender trust or be wasted without good governance. A bar chart comparing prices and a table of microfinance outcomes help evaluate these strategies.',
      examples: [
        'A line graph shows world coffee prices falling sharply while the Fairtrade minimum price stays fixed. Step 1 describe the gap: ordinary farmers receive much less during a price fall. Step 2 explain: the Fairtrade minimum protects farmers from low prices and the premium funds community projects. Step 3 evaluate: only a minority of farmers are certified, and the premium may be small compared with total income.',
        'A table shows a microfinance bank lending $500 to 1,000 women for small businesses; 95% repay on time. Step 1 calculate the total lent: $500,000. Step 2 explain the benefit: women gain income to pay school fees and improve housing. Step 3 evaluate: high interest rates and lack of business skills can cause some loans to fail, so training matters.',
        'A bar chart compares government spending before and after debt relief: health spending rises from 8% to 15% of the budget. Step 1 describe the change. Step 2 explain: money that went to repay debt is spent on clinics and teachers. Step 3 evaluate: debt relief can help if the government is honest, but lenders may be less willing to lend again and corruption could waste the money.'
      ],
      terms: [
        ['Fairtrade certification', 'A labelling scheme that guarantees producers a minimum price and a premium for community development.', 'Fairtrade label'],
        ['microfinance', 'Small loans, savings and insurance for people who cannot access normal banking services.', 'microcredit'],
        ['debt relief', 'The cancellation or reduction of the money a country owes to lenders.', 'debt cancellation'],
        ['cooperative', 'A business owned and run by its members, such as farmers who share equipment and negotiate prices together.', 'cooperatives']
      ],
      facts: [
        ['Describe how Fairtrade supports farmers.', 'it pays a minimum price and a premium for community projects;guaranteed price;premium', 'Fairtrade pays farmers a guaranteed minimum price and a premium for community projects.', 'Think about price and premium.'],
        ['Explain how microfinance can help people start a business.', 'small loans are given without normal collateral;money to buy stock or equipment;often loans to women;small regular repayments', 'Microfinance provides small loans to people without normal collateral, so they can buy stock or equipment and repay in small amounts.', 'Think about who cannot get a bank loan.'],
        ['State what debt relief means.', 'cancelling or reducing a country debt;forgiving debt;reducing debt repayments', 'Debt relief is the cancellation or reduction of a country debt.', 'Think about money owed being cancelled.'],
        ['Explain one limitation of Fairtrade.', 'it is only a small share of the market;certification costs can exclude the poorest;the premium may be small', 'Fairtrade is only a small share of the global market, and certification costs can exclude the poorest farmers.', 'Think about how many products carry the label.']
      ],
      calcs: [
        ['A Fairtrade coffee cooperative sells 20,000 kg with a premium of $1.50 per kg. Calculate the total premium.', 30000, 'USD', 1, '30000', 'Premium = 20,000 x 1.50 = $30,000.', 'Multiply quantity by premium per kg.'],
        ['A microfinance borrower receives a $500 loan and repays 10% simple interest over one year. How much is repaid in total?', 550, 'USD', 0.5, '550', 'Interest = 10% of 500 = $50. Total repaid = 500 + 50 = $550.', 'Find the interest, then add the original loan.']
      ],
      choice: ['Evaluate which combination is most likely to reduce rural poverty in the long term.', ['Fair trade income plus microfinance and business training for small farmers', 'Emergency food aid alone every year', 'A large loan for a prestige project with no local involvement', 'Higher tariffs that stop all exports'], 0, 'Fair trade raises farm incomes while microfinance and training help families start businesses, so together they build lasting local income.', 'Which option combines stable income with local business support?'],
      written: ['Evaluate the strengths and limitations of Fairtrade and microfinance as strategies to reduce poverty. (9 marks)', [
        ['Fairtrade guarantees a minimum price and a premium for schools and clinics', ['minimum price', 'premium', 'schools', 'clinics']],
        ['Fairtrade limitation: small market share and certification costs can exclude the poorest', ['small share', 'market', 'certification', 'exclude']],
        ['Microfinance gives small loans to people without collateral, often women', ['small loans', 'collateral', 'women', 'microfinance']],
        ['Microfinance limitation: high interest rates and some businesses fail', ['interest', 'fail', 'high interest', 'risk']],
        ['Evaluation: both help but work best together with training and fair access, and they cannot replace wider development', ['together', 'training', 'wider development', 'judgement', 'both help']]
      ], 4, 'Fairtrade guarantees a minimum price and a premium that can fund schools and clinics, which helps farmers when world prices fall. However, Fairtrade has a small market share and certification costs can exclude the poorest farmers. Microfinance gives small loans to people without collateral, often women, so they can start small businesses and earn income. Yet interest rates can be high and some businesses fail. Both help but work best together with business training and fair access, and they cannot replace wider development such as education, health and infrastructure.', 'Assess each strategy in turn with a strength and a limit.', 'Finish with a judgement about when they work best.'],
      recap: 'Fair trade gives a minimum price and premium, microfinance gives small loans to people without collateral, and debt relief frees government money; each has limits.'
    },
    {
      id: 'nigeria-location-context-case-study', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'Nigeria case study: location, context and global links',
      summary: 'NEE case study: Nigeria location, climate, population, economy, regional and global links, and development challenges.',
      caseStudy: true, rich: true, caseStudyName: 'Nigeria: location and context (NEE)',
      teach: 'Location: Nigeria is a newly emerging economy (NEE) in West Africa on the Gulf of Guinea. It borders Benin, Niger, Chad and Cameroon and covers about 924,000 km2. It has a population of over 220 million, the largest in Africa, with the capital Abuja and the largest city Lagos. The south has a tropical climate and rainforest, while the north is drier and moves into the semi-arid Sahel. The Niger and Benue rivers meet near the centre of the country. Causes: Nigeria has large oil and natural gas reserves, fertile farmland, a young and growing workforce and a large internal market. It is a member of OPEC and ECOWAS and trades with the UK, USA, India and China. Regional and global links include oil exports, imports of machinery and manufactured goods, foreign investment, aid and remittances from Nigerians living abroad. Effects: oil has brought foreign income and allowed rapid economic growth, but it has also created oil dependency, corruption and serious pollution in the Niger Delta. Wealth is uneven between the richer south and the poorer, drier north, and rapid urbanisation puts pressure on housing, traffic and services in Lagos. Responses: the government has tried to diversify into agriculture, manufacturing, digital services and tourism, and has invested in roads, railways, power and education. These strategies can reduce dependence on oil, but progress is limited by poor infrastructure, insecurity and inequality. Use the map of Nigeria, a population pyramid and a table of oil exports in your answers.',
      examples: [
        'Location map. Step 1 find Nigeria on a map of West Africa and mark the Gulf of Guinea, Niger, Cameroon, Abuja and Lagos. Step 2 describe Nigeria is a coastal NEE with a large population and a central position in West Africa. Step 3 explain why the coast and oil ports help trade with other continents.',
        'Population pyramid. Step 1 describe the wide base and narrow top, showing many young people and few elderly people. Step 2 explain the causes: high birth rates and lower life expectancy than HICs. Step 3 evaluate the effects: a large future workforce, but pressure on schools, jobs and housing.',
        'Data table on the economy. Step 1 identify that oil and gas provide most export earnings. Step 2 explain the risk of oil dependency: world oil prices and demand can fall suddenly. Step 3 evaluate diversification into farming, manufacturing and services as a long-term response.'
      ],
      terms: [
        ['oil dependency', 'When a country relies heavily on oil exports for government income and foreign currency, making it vulnerable to price changes.', 'dependence on oil'],
        ['diversification', 'Developing a wider range of industries and products so an economy depends less on one activity.', 'diversify'],
        ['remittances', 'Money sent home by people working abroad to their families.', 'remittance'],
        ['Sahel', 'The semi-arid transition zone on the southern edge of the Sahara desert, including northern Nigeria.', 'the Sahel']
      ],
      facts: [
        ['Describe the location of Nigeria.', 'West Africa on the Gulf of Guinea;bordered by Benin Niger Chad and Cameroon;West Africa', 'Nigeria is in West Africa on the Gulf of Guinea, bordered by Benin, Niger, Chad and Cameroon.', 'Use the map description from the case study.'],
        ['Explain why Nigeria is classified as an NEE.', 'rapid economic growth and large oil reserves;growing services and manufacturing;large young workforce and market', 'Nigeria is an NEE because its economy is growing quickly with oil, services and manufacturing and a large young workforce.', 'Link growth to oil and a young population.'],
        ['State one major export from Nigeria.', 'oil;natural gas;petroleum', 'Oil and natural gas are Nigeria major exports.', 'Think of the Niger Delta.'],
        ['State one development challenge in Nigeria.', 'oil dependency;inequality between north and south;poor infrastructure;rapid urbanisation;power shortages', 'Challenges include oil dependency, north-south inequality, poor infrastructure and rapid urbanisation.', 'Think about wealth differences and infrastructure.']
      ],
      calcs: [
        ['Nigeria has a population of about 220 million and an area of 924,000 km2. Calculate the population density.', 238, 'people/km2', 1, '238', 'Population density = 220,000,000 / 924,000 = 238 people per km2.', 'Divide population by area.'],
        ['Oil and gas provide 60% of government revenue. If total government revenue is $25 billion, how much comes from oil and gas?', 15, 'USD billion', 0.1, '15', 'Oil revenue = 60% of 25 = 15, so $15 billion.', 'Find 60% of $25 billion.']
      ],
      choice: ['Evaluate which global link is most important for the Nigerian economy.', ['Oil exports through OPEC and trade with major economies, though this creates dependence on oil prices', 'Tourism from European beaches, which provides most jobs', 'Aid from charities, which supplies most government income', 'Fishing in the Gulf of Guinea, which earns most foreign currency'], 0, 'Oil exports through OPEC and trade with major economies are the main source of foreign income, but they make Nigeria vulnerable to oil price changes.', 'Which option matches the case study export data?'],
      written: ['Explain how the location and resources of Nigeria help and limit its development. (6 marks)', [
        ['Coastal location on the Gulf of Guinea helps trade and oil exports', ['coast', 'Gulf of Guinea', 'trade', 'port']],
        ['Oil and gas reserves bring foreign income and government revenue', ['oil', 'gas', 'reserves', 'revenue']],
        ['Fertile land and a large young population provide resources and workers', ['fertile', 'farmland', 'young', 'workforce', 'population']],
        ['Oil dependency makes income fall when prices change', ['oil dependency', 'prices', 'depend', 'vulnerable']],
        ['Inequality, pollution and poor infrastructure limit development', ['inequality', 'pollution', 'infrastructure', 'corruption']],
        ['Diversification is needed to spread growth', ['diversification', 'diversify', 'manufacturing', 'services']]
      ], 4, 'The coastal location on the Gulf of Guinea helps Nigeria trade and export oil. Oil and gas reserves bring foreign income, while fertile land and a large young population provide resources and workers. However, oil dependency makes income fall when prices change. Inequality between the richer south and poorer north, pollution in the Niger Delta and poor infrastructure limit development, so Nigeria needs to diversify into farming, manufacturing and services.', 'Give both helps and limits, with named evidence.', 'Balance the benefits of resources against the problems they create.'],
      recap: 'Nigeria is a West African NEE with over 220 million people, oil and gas wealth, trade links through OPEC and ECOWAS, and challenges of oil dependency, inequality and infrastructure.'
    },
    {
      id: 'nigeria-tncs-aid-case-study', sec: 'p2-economic', sp: ['3.2.2'], diff: 'stretch',
      title: 'Nigeria case study: TNCs, aid and economic change',
      summary: 'NEE case study: Shell and other TNCs in Nigeria, advantages and disadvantages, aid and Chinese investment, and responses.',
      caseStudy: true, rich: true, caseStudyName: 'Nigeria: TNCs and aid (NEE)',
      teach: 'Location: The oil TNC Shell has operated in Nigeria since the 1950s, mainly in the Niger Delta on the southern coast, while other TNCs such as Unilever, Nestle and MTN invest in factories, phones and services across the country. Causes: TNCs invest in Nigeria because of its large oil and gas reserves, large and growing market, young and cheaper workforce, and government incentives. The Niger Delta has oil terminals and ports for export. Effects: TNC investment brings jobs, taxes, foreign currency and infrastructure, and transfers technology and skills to Nigerian workers. The multiplier effect supports local suppliers and businesses. However, oil spills and gas flaring have polluted water, farmland and air in the Niger Delta, damaging fishing and farming. Profits are often sent back to the country of the TNC headquarters (profit repatriation), some workers are low-paid and there have been conflicts over land and oil revenue. Aid from organisations such as the World Bank and China has funded roads, railways, power and schools, but aid can increase debt or be tied to foreign contracts. Responses: the Nigerian government has introduced tougher environmental rules, local content laws requiring oil companies to employ Nigerians, and a clean-up programme for the Niger Delta. It also encourages diversification and a sovereign wealth fund to save oil income. These responses can reduce harm, but enforcement is difficult and oil pollution remains a serious problem. Use the map of the Niger Delta and a table of TNC costs and benefits in your answers.',
      examples: [
        'Map of the Niger Delta. Step 1 locate the delta on the south coast and mark Port Harcourt and oil pipelines. Step 2 explain why the location attracted TNCs: oil reserves and coastal export ports. Step 3 evaluate the effects on local people who depend on fishing and farming.',
        'Costs and benefits table. Step 1 list benefits: jobs, taxes, skills, infrastructure and local suppliers. Step 2 list costs: oil spills, gas flaring, low pay, profit repatriation and conflict. Step 3 explain why benefits and costs are not shared equally between Lagos, the delta and the north.',
        '9-mark structure. Point: TNCs have helped Nigeria grow. Evidence: oil exports, jobs and tax revenue. Explain: investment and the multiplier effect create more businesses. Link: however, pollution and profit repatriation reduce the benefit. Judgement: stronger regulation and diversification are needed.'
      ],
      terms: [
        ['oil spill', 'The release of oil into the environment, usually from a pipeline or tanker, which harms water, soil and wildlife.', 'oil spills'],
        ['Niger Delta', 'The oil-rich wetland region on the southern coast of Nigeria where rivers meet the Gulf of Guinea.', 'the Niger Delta'],
        ['profit repatriation', 'The return of profits earned by a foreign company to its home country.', 'repatriated profits'],
        ['resource curse', 'The idea that countries rich in natural resources can still suffer poor development because of conflict, corruption and dependency.', 'paradox of plenty']
      ],
      facts: [
        ['Describe where Shell operates in Nigeria.', 'in the Niger Delta on the south coast;Port Harcourt;Niger Delta', 'Shell operates mainly in the Niger Delta on the southern coast of Nigeria.', 'Think about the oil-rich coastal region.'],
        ['Explain why TNCs such as Shell invest in Nigeria.', 'large oil and gas reserves;large growing market;cheaper young workforce;government incentives', 'TNCs invest because of large oil and gas reserves, a large growing market, cheaper labour and government incentives.', 'Think about resources, market and labour.'],
        ['State one advantage of TNC investment for Nigeria.', 'jobs;taxes;foreign currency;skills and technology;infrastructure', 'TNC investment brings jobs, taxes, foreign currency, skills and infrastructure.', 'Think about money and employment.'],
        ['State one disadvantage of TNC investment for the Niger Delta.', 'oil spills;pollution of water and farmland;gas flaring;profit repatriation;conflict', 'Disadvantages include oil spills, pollution, gas flaring, profit repatriation and conflict.', 'Think about pollution and where profits go.']
      ],
      calcs: [
        ['A TNC has revenue of $2 billion in Nigeria and pays 15% in tax. How much tax does it pay?', 300, 'USD million', 1, '300', 'Tax = 15% of 2,000,000,000 = $300,000,000 = $300 million.', 'Find 15% of $2 billion.'],
        ['An oil company pays $60 million in compensation to 15,000 people. How much does each person receive on average?', 4000, 'USD', 1, '4000', 'Compensation per person = 60,000,000 / 15,000 = $4,000.', 'Divide the total by the number of people.']
      ],
      choice: ['Evaluate the overall impact of TNCs on Nigeria.', ['They bring jobs, taxes and investment but also pollution, oil spills and profit repatriation, so benefits are mixed', 'They only bring benefits and cause no environmental damage', 'They have no effect on the Nigerian economy', 'They only employ foreign workers and pay no taxes'], 0, 'TNCs bring jobs, taxes and investment, but oil spills, pollution and profit repatriation mean the benefits are mixed and uneven.', 'Look for a balanced judgement.'],
      written: ['Evaluate the extent to which TNCs have helped Nigeria develop. (9 marks)', [
        ['Location and causes: Shell in the Niger Delta; oil reserves, market and labour attract TNCs', ['Shell', 'Niger Delta', 'oil', 'market', 'labour']],
        ['Benefits: jobs, taxes, foreign currency, skills and infrastructure', ['jobs', 'taxes', 'foreign currency', 'skills', 'infrastructure']],
        ['Costs: oil spills, gas flaring, pollution of fishing and farming', ['oil spills', 'gas flaring', 'pollution', 'farmland', 'fishing']],
        ['Profit repatriation and low pay limit local benefits', ['profit repatriation', 'repatriation', 'low pay', 'leakage']],
        ['Responses: regulation, local content laws, clean-up and diversification', ['regulation', 'local content', 'clean-up', 'diversification']],
        ['Evaluation: TNCs helped growth but costs are uneven, so stronger management is needed', ['uneven', 'balanced', 'regulation', 'costs', 'helped growth']]
      ], 4, 'Shell and other TNCs are attracted to Nigeria by oil reserves in the Niger Delta, the large market and cheaper labour. TNCs bring jobs, taxes, foreign currency, skills and infrastructure, which help Nigeria grow. However, oil spills, gas flaring and pollution damage fishing and farmland, while profit repatriation and low pay limit local benefits. The government has responded with regulation, local content laws and a clean-up programme. TNCs have helped growth, but the costs are uneven, so stronger management and diversification are needed.', 'Cover location and cause, benefits, costs and responses before judging.', 'Give both sides and end with a clear judgement.'],
      recap: 'TNCs such as Shell bring jobs, taxes and investment to Nigeria but cause oil spills, pollution and profit repatriation; regulation, local content laws and diversification are responses.'
    },
    {
      id: 'tncs-role', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'The role of transnational corporations (TNCs)',
      summary: 'Learn what TNCs are, why they invest in poorer countries, and their advantages and disadvantages for host countries.',
      teach: 'A transnational corporation (TNC) is a large company that operates in more than one country. Its headquarters are usually in an HIC, while factories, mines, call centres or farms are located in LICs and NEEs. TNCs bring foreign direct investment (FDI), create jobs, pay taxes, build infrastructure and transfer technology and skills. They can also create a multiplier effect: wages and local purchases support other businesses, creating more jobs. TNCs locate in LICs and NEEs because of cheaper labour, raw materials, land, lower taxes, government incentives and access to new markets. A branch plant is a factory or office opened by a TNC in another country. Disadvantages include low wages, poor working conditions, environmental damage, profit repatriation, tax avoidance and competition with local businesses. A flow map of TNC investment or a table of costs and benefits helps evaluate their impact. TNCs are powerful global players, and their effects depend on government rules and how much they invest locally.',
      examples: [
        'A flow map shows investment arrows from Japan, Europe and the USA to factories in China, Mexico and Vietnam. Step 1 describe the pattern: investment flows from high-income headquarters to lower-cost production countries. Step 2 explain why: TNCs seek cheaper labour, resources and growing markets. Step 3 evaluate: host countries gain jobs and technology but may lose control over working conditions and profits.',
        'A data table compares a TNC factory with a local firm. Step 1 note the TNC pays 500 workers $4 a day and exports most output; the local firm pays 80 workers $5 a day and sells locally. Step 2 explain the multiplier effect: TNC wages support food stalls and transport. Step 3 evaluate: the TNC creates more jobs but some are low-paid and profits leave the country.',
        'A bar chart shows tax paid by TNCs in a country falling after profits are moved to a low-tax country. Step 1 describe the fall. Step 2 explain tax avoidance: the company records profits in another country. Step 3 evaluate: governments need international rules to make TNCs pay a fair share.'
      ],
      terms: [
        ['transnational corporation (TNC)', 'A large company that owns or operates factories, offices or shops in more than one country.', 'TNC;TNCs'],
        ['foreign direct investment (FDI)', 'Money invested by a foreign company in buildings, equipment and businesses in another country.', 'FDI'],
        ['branch plant', 'A factory or office opened in another country by a large company whose headquarters are elsewhere.', 'branch plants'],
        ['tax avoidance', 'Using legal methods to reduce the tax a company pays, for example by recording profits in a low-tax country.', 'tax avoidance schemes']
      ],
      facts: [
        ['Describe what is meant by a transnational corporation (TNC).', 'a large company that operates in more than one country;company with factories or offices in several countries', 'A TNC is a large company that owns or operates factories, offices or shops in more than one country.', 'Think about companies with headquarters and branches abroad.'],
        ['Explain why TNCs locate factories in NEEs.', 'cheaper labour;raw materials;new markets;government incentives;lower taxes', 'TNCs locate in NEEs for cheaper labour, raw materials, new markets, lower taxes and government incentives.', 'Think about costs and markets.'],
        ['State one advantage of TNCs for a host country.', 'jobs;taxes;technology and skills;infrastructure;foreign investment', 'TNCs bring jobs, taxes, technology, skills and infrastructure to host countries.', 'Think about what the TNC brings.'],
        ['State one disadvantage of TNCs for a host country.', 'low wages;profit repatriation;environmental damage;tax avoidance;competition with local firms', 'Disadvantages include low wages, profit repatriation, environmental damage and tax avoidance.', 'Think about where profits go.']
      ],
      calcs: [
        ['A TNC invests $800 million in a country. 30% is spent on local materials and wages. How much is spent locally?', 240, 'USD million', 1, '240', 'Local spending = 30% of 800 = $240 million.', 'Find 30% of $800 million.'],
        ['A TNC employs 4,000 workers directly. The multiplier creates 2.5 times as many total jobs. How many jobs are supported in total?', 10000, 'jobs', 10, '10000', 'Total jobs = 4,000 x 2.5 = 10,000 jobs.', 'Multiply direct jobs by the multiplier.']
      ],
      choice: ['Evaluate why TNCs locate factories in NEEs rather than HICs.', ['Cheaper labour, raw materials and growing markets reduce costs and increase profits', 'NEEs always have stronger environmental laws', 'NEEs have higher wages than HICs', 'NEEs have no workers or transport links'], 0, 'TNCs choose NEEs for cheaper labour, raw materials, growing markets, lower taxes and government incentives, which reduce costs and raise profits.', 'Which option lists cost and market advantages?'],
      written: ['Evaluate the advantages and disadvantages of TNCs for a host country. (6 marks)', [
        ['TNCs create jobs and bring foreign direct investment', ['jobs', 'foreign direct investment', 'FDI', 'investment']],
        ['TNCs pay taxes, transfer technology and build infrastructure', ['taxes', 'technology', 'skills', 'infrastructure']],
        ['The multiplier effect supports local suppliers and businesses', ['multiplier', 'local suppliers', 'local businesses']],
        ['TNCs may pay low wages or offer poor working conditions', ['low wages', 'working conditions', 'low pay']],
        ['Profits can be repatriated and TNCs may cause pollution or avoid tax', ['repatriation', 'profit', 'pollution', 'tax avoidance']],
        ['Effect depends on government regulation and local links', ['regulation', 'government', 'local links', 'depends']]
      ], 4, 'TNCs create jobs and bring foreign direct investment, and they pay taxes, transfer technology and build infrastructure. The multiplier effect supports local suppliers and businesses. However, TNCs may pay low wages or offer poor working conditions, send profits home through repatriation and cause pollution or tax avoidance. The overall effect depends on government regulation and how many local links the TNC builds.', 'Give benefits and drawbacks, then say what the outcome depends on.', 'Use examples from the case studies to support each side.'],
      recap: 'TNCs are large companies operating in several countries; they bring jobs, investment and technology but can cause low wages, pollution, profit repatriation and tax avoidance.'
    }
    ,
    {
      id: 'uk-economic-change-causes', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'Causes of UK economic change and deindustrialisation',
      summary: 'Learn how the UK economy changed from heavy industry to services and why manufacturing declined.',
      teach: 'The UK was the first country to industrialise. In the 19th and early 20th centuries, coal, iron, steel, shipbuilding, textiles and engineering employed millions of people in cities such as Manchester, Sheffield, Glasgow, Cardiff and Newcastle. Since the 1970s, the UK has deindustrialised: manufacturing jobs fell from about 8 million to around 3 million. Causes include globalisation and cheaper imports from countries such as China, mechanisation and automation that replaced workers, the loss of the British Empire and its protected markets, the rise of North Sea oil and gas, privatisation of nationalised industries, and changing consumer demand. The old industrial regions lost their main employers, causing unemployment, population decline, derelict land and social problems. At the same time, the service sector grew in finance, retail, health, education, tourism and digital technology. A map of old industrial regions and a line graph of manufacturing employment show this change. The UK economy is now post-industrial, but the change has been uneven, with London and the south-east growing faster than former industrial areas in the north and Midlands.',
      examples: [
        'A line graph shows UK manufacturing employment falling from 8 million in 1970 to 3 million today. Step 1 describe the trend: a steep decline, especially in the 1980s. Step 2 explain the causes: global competition, cheaper imports and mechanisation. Step 3 evaluate: service jobs replaced some manufacturing jobs, but many were lower-paid or in different regions.',
        'A map of the UK marks old industrial regions such as South Wales, the North East, Merseyside and central Scotland. Step 1 describe the pattern. Step 2 explain why these regions declined: they depended on coal, steel, shipbuilding and textiles, which faced foreign competition. Step 3 evaluate: some cities regenerated through services and universities, while others still have lower incomes.',
        'A table compares two towns: Town A lost 5,000 steel jobs and now has 12% unemployment; Town B gained 4,000 service and logistics jobs and has 4% unemployment. Step 1 describe the difference. Step 2 explain: footloose service firms chose Town B because of motorways and cheaper land. Step 3 evaluate: government investment and skills training can attract new industries.'
      ],
      terms: [
        ['deindustrialisation', 'The decline of manufacturing industry and the jobs it provides in a country or region.', 'deindustrialization'],
        ['globalisation', 'The growing links between countries through trade, investment, technology and culture.', 'globalization'],
        ['primary industry', 'Work that extracts raw materials from the Earth, such as farming, mining, fishing and forestry.', 'primary industries;primary sector'],
        ['tertiary industry', 'Work that provides services, such as retail, finance, health, education and tourism.', 'tertiary industries;tertiary sector']
      ],
      facts: [
        ['Describe what is meant by deindustrialisation.', 'the decline of manufacturing industry and jobs;loss of factory jobs;fall in manufacturing employment', 'Deindustrialisation is the decline of manufacturing industry and the jobs it provides.', 'Think about factories closing.'],
        ['Explain why UK manufacturing declined after the 1970s.', 'global competition and cheaper imports;mechanisation replaced workers;loss of empire markets;privatisation', 'UK manufacturing declined because of global competition, cheaper imports, mechanisation, loss of empire markets and privatisation.', 'Think about competition and machines.'],
        ['State one sector that grew as UK manufacturing declined.', 'services;finance;retail;tourism;health;education;digital technology', 'The service sector grew, including finance, retail, tourism, health, education and digital technology.', 'Think about jobs in offices, shops and schools.'],
        ['State one effect of deindustrialisation on old industrial regions.', 'unemployment;population decline;derelict land;lower income;social problems', 'Old industrial regions suffered unemployment, population decline, derelict land and lower incomes.', 'Think about what happens when factories close.']
      ],
      calcs: [
        ['UK manufacturing employment fell from 8 million to 3 million. Calculate the percentage fall.', 62.5, '%', 0.1, '62.5', 'Fall = 8 - 3 = 5 million. Percentage fall = 5 / 8 x 100 = 62.5%.', 'Find the fall, divide by the original number.'],
        ['A factory closure loses 1,000 direct jobs. The local multiplier is 2.5. How many total jobs are lost?', 2500, 'jobs', 10, '2500', 'Total job losses = 1,000 x 2.5 = 2,500 jobs.', 'Multiply direct job losses by the multiplier.']
      ],
      choice: ['Evaluate the main cause of UK deindustrialisation.', ['Global competition, cheaper imports and mechanisation reduced demand for UK manufactured goods', 'The UK ran out of all raw materials and workers', 'The government banned all factories in the UK', 'All UK factories moved to London'], 0, 'Global competition, cheaper imports and mechanisation reduced demand for UK manufactured goods and replaced workers.', 'Which option combines trade competition and machines?'],
      written: ['Explain why the UK manufacturing industry declined after the 1970s. (4 marks)', [
        ['Globalisation brought cheaper imports from countries such as China', ['globalisation', 'cheaper imports', 'imports', 'China']],
        ['Mechanisation and automation replaced factory workers', ['mechanisation', 'automation', 'machines', 'replaced workers']],
        ['The loss of the British Empire reduced protected markets', ['empire', 'protected markets', 'lost markets']],
        ['Privatisation and the growth of North Sea oil changed investment', ['privatisation', 'North Sea oil', 'investment']],
        ['Changing demand shifted jobs towards services', ['services', 'demand', 'tertiary']]
      ], 4, 'Globalisation brought cheaper imports from countries such as China, which competed with UK factories. Mechanisation and automation replaced factory workers, reducing the number of jobs. The loss of the British Empire reduced protected markets for UK goods, while privatisation and the growth of North Sea oil changed investment. Changing demand also shifted jobs towards services.', 'Give several causes and explain how each reduced manufacturing.', 'Link each cause to fewer factories or jobs.'],
      recap: 'The UK deindustrialised after the 1970s because of global competition, cheaper imports, mechanisation, loss of empire markets and privatisation; service jobs grew but regions changed unevenly.'
    },
    {
      id: 'uk-post-industrial-economy', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'The UK post-industrial economy',
      summary: 'Learn the features of the UK post-industrial economy, including services, quaternary industry and regional differences.',
      teach: 'The UK is now a post-industrial economy, meaning most jobs and wealth come from services and knowledge industries rather than manufacturing. The service sector includes retail, finance, banking, insurance, tourism, health, education, transport and creative industries, and provides about 80% of GDP. Quaternary industry is the knowledge-based part of the economy, including research and development, universities, software, design, consultancy and scientific research. These industries are footloose because they can locate almost anywhere with good transport, broadband and skilled workers. The UK has world-leading universities, a global financial centre in London, a large creative and digital sector and growing renewable energy and life sciences. However, the change has been uneven: London and the south-east attract much investment, while former industrial areas in the north and Midlands have lower wages and productivity. A choropleth map of employment by sector and a photograph of a science park or office development show these patterns. The post-industrial economy brings high-value jobs but also insecurity, low-paid service work and a need for constant skills training.',
      examples: [
        'A pie chart shows UK employment by sector: services 80%, manufacturing 9%, construction 7%, agriculture 1% and other 3%. Step 1 describe the pattern: services dominate. Step 2 explain: finance, health, education, retail and digital services employ most people. Step 3 evaluate: manufacturing still matters for exports and research even though it employs fewer people.',
        'A choropleth map shows GVA per head highest in London and the south-east and lower in parts of Wales, the north-east and the Midlands. Step 1 describe the pattern. Step 2 explain: footloose quaternary and financial firms cluster near skilled workers, universities and airports. Step 3 evaluate: the map shows regional inequality inside the post-industrial economy.',
        'A photograph shows a science park with modern offices next to a university. Step 1 identify the quaternary jobs: research, software and design. Step 2 explain why the firms located there: skilled graduates, good transport and government research funding. Step 3 evaluate: such jobs are well paid but may not help workers without qualifications.'
      ],
      terms: [
        ['post-industrial economy', 'An economy where most jobs and wealth come from services and knowledge industries rather than manufacturing.', 'post-industrial'],
        ['quaternary industry', 'Knowledge-based work such as research, design, software, consultancy and education.', 'quaternary industries;quaternary sector'],
        ['service sector', 'Industries that provide services to people and businesses, such as retail, finance, health, education and tourism.', 'tertiary sector;services'],
        ['footloose', 'Describes an industry that can locate in many places because it does not need raw materials or heavy transport.', 'footloose industry']
      ],
      facts: [
        ['Describe what is meant by a post-industrial economy.', 'most jobs and wealth come from services and knowledge industries;decline of manufacturing and growth of services', 'A post-industrial economy has most jobs and wealth in services and knowledge industries rather than manufacturing.', 'Think about services and knowledge work.'],
        ['Explain why the UK service and quaternary sectors have grown.', 'rising demand for services;growth of finance and technology;more people in education and health;globalisation', 'Service and quaternary sectors grew with rising demand for finance, technology, health, education and other services.', 'Think about what people and businesses buy.'],
        ['State one example of quaternary industry in the UK.', 'research and development;software design;universities;consultancy;life sciences', 'Examples include research and development, software design, universities and consultancy.', 'Think about knowledge and research jobs.'],
        ['State one consequence of the UK post-industrial economy.', 'regional inequality;more high-value jobs;low-paid service work;need for skills training', 'Consequences include regional inequality, more high-value jobs, low-paid service work and a need for skills training.', 'Think about who benefits and where.']
      ],
      calcs: [
        ['UK GDP is about $3 trillion and services provide 80% of it. Calculate the value of services.', 2.4, 'USD trillion', 0.05, '2.4', 'Services = 80% of 3 = 2.4, so $2.4 trillion.', 'Find 80% of $3 trillion.'],
        ['The UK has 34 million workers and 3 million work in manufacturing. Calculate manufacturing as a percentage of all workers.', 8.8, '%', 0.1, '8.8', 'Percentage = 3 / 34 x 100 = 8.8%.', 'Divide manufacturing workers by all workers.']
      ],
      choice: ['Evaluate which feature best describes the UK post-industrial economy.', ['Most workers are employed in services and knowledge industries rather than manufacturing', 'Most workers are employed in coal mining and steel making', 'Most workers are subsistence farmers', 'Most workers are employed in fishing and forestry'], 0, 'A post-industrial economy has most workers in services and knowledge industries, with manufacturing employing a much smaller share.', 'Which option describes service and knowledge work?'],
      written: ['Explain how the UK economy has changed since 1970. (6 marks)', [
        ['Manufacturing and primary industries declined', ['manufacturing declined', 'deindustrialisation', 'primary', 'coal', 'steel']],
        ['Service industries such as finance, retail and health grew', ['services', 'finance', 'retail', 'health', 'tertiary']],
        ['Quaternary and knowledge industries expanded', ['quaternary', 'research', 'technology', 'universities', 'design']],
        ['Globalisation and technology changed the type of work', ['globalisation', 'technology', 'digital', 'computers']],
        ['Regional inequality grew between London and the south-east and former industrial areas', ['regional inequality', 'London', 'south-east', 'north', 'uneven']],
        ['Workers need new skills and training', ['skills', 'training', 'education']]
      ], 4, 'Since 1970 manufacturing and primary industries such as coal and steel declined, so many factory jobs were lost. Service industries such as finance, retail, health and education grew, and quaternary knowledge industries in research, technology and universities expanded. Globalisation and digital technology changed the type of work. Regional inequality grew between London and the south-east and former industrial areas in the north, so workers need new skills and training.', 'Cover decline, growth and the uneven effects.', 'Use sector names and examples.'],
      recap: 'The UK is a post-industrial economy with most jobs in services and quaternary knowledge industries, but growth is uneven and workers need new skills.'
    },
    {
      id: 'nissan-sunderland-sustainable-manufacturing-case-study', sec: 'p2-economic', sp: ['3.2.2'], diff: 'stretch',
      title: 'Nissan Sunderland case study: TNC investment and sustainable manufacturing',
      summary: 'UK TNC case study: Nissan in Sunderland location, causes, economic and environmental effects, and sustainable manufacturing strategies.',
      caseStudy: true, rich: true, caseStudyName: 'Nissan Sunderland (TNC in the UK)',
      teach: 'Location: Nissan opened a car plant in 1984 at Washington, on the edge of Sunderland in north-east England. It is a greenfield site near the A19, the port of Sunderland and Newcastle airport, in a region with high unemployment after shipbuilding and coal declined. Causes: Nissan, a Japanese TNC, chose the UK to access the large European market, helped by government grants and enterprise zone incentives, skilled workers, good transport and English-speaking business environment. Effects: the plant directly employs about 6,000 people and supports tens of thousands more in the supply chain and local services through the multiplier effect. It exports most of its cars and has attracted other Japanese companies to the region, improving skills and infrastructure. However, the plant is a branch plant owned abroad, so profits leave the UK, and it faces competition and trade uncertainty. Responses: Nissan has made manufacturing more sustainable. It produces electric vehicles such as the Leaf and announced EV36Zero, a project combining electric car production, a battery plant and renewable energy. The plant uses solar panels and wind power, recycles water and materials, and aims for carbon neutral production. It trains local workers and works with schools and universities. Sustainability is still limited because car production uses steel, aluminium, plastics and energy, and the switch to electric cars depends on demand and charging infrastructure. Use the map of the site and a graph of car production in your answers.',
      examples: [
        'Location map. Step 1 locate Sunderland in north-east England and mark the A19, the port and Newcastle airport. Step 2 explain why the site is attractive: flat greenfield land, good transport and a local workforce. Step 3 evaluate: the region needed jobs after shipbuilding and coal declined, so government grants helped attract Nissan.',
        'Effects diagram. Step 1 start with 6,000 direct jobs at the plant. Step 2 add the supply chain, local shops, transport and services supported by wages. Step 3 evaluate: the multiplier effect creates many more jobs, but profits go to Japan and the plant depends on global demand.',
        'Sustainability evaluation. Step 1 list actions: electric cars, solar and wind power, battery production, water recycling and training. Step 2 explain the benefits: lower emissions and new green jobs. Step 3 evaluate the limits: making cars still uses resources and energy, and electric cars need clean electricity and charging points.'
      ],
      terms: [
        ['supply chain', 'The network of companies and workers that provide parts, materials and services to make and deliver a product.', 'supply chains'],
        ['electric vehicle', 'A car powered by an electric motor and battery instead of a petrol or diesel engine.', 'electric vehicles;EV'],
        ['carbon neutral', 'Producing no net carbon dioxide emissions by reducing emissions and balancing the rest, for example by planting trees or using renewable energy.', 'net zero carbon'],
        ['greenfield site', 'Land that has not been built on before, often farmland on the edge of a town.', 'greenfield sites']
      ],
      facts: [
        ['Describe where the Nissan car plant is located.', 'Sunderland in north-east England;Washington near Sunderland;north-east England', 'The Nissan plant is at Washington near Sunderland in north-east England.', 'Use the location from the case study.'],
        ['Explain why Nissan chose to build a plant in Sunderland.', 'government grants and incentives;access to the European market;good transport and port;skilled workers and high unemployment', 'Nissan chose Sunderland for government grants, access to the European market, good transport and available workers.', 'Think about costs, market and government help.'],
        ['State one economic effect of Nissan on north-east England.', 'thousands of direct jobs;supply chain jobs;multiplier effect;skills and training;attracts other firms', 'Nissan provides thousands of direct and supply chain jobs, supports the multiplier effect and attracts other firms.', 'Think about jobs and suppliers.'],
        ['State one sustainability strategy used by Nissan.', 'electric vehicles;renewable energy;battery production;water recycling;carbon neutral production', 'Nissan produces electric vehicles, uses renewable energy, recycles water and aims for carbon neutral production.', 'Think about electric cars and energy.']
      ],
      calcs: [
        ['The plant makes about 350,000 cars a year and exports 80% of them. How many cars are exported?', 280000, 'cars', 10, '280000', 'Exported cars = 80% of 350,000 = 280,000.', 'Find 80% of 350,000.'],
        ['Nissan employs 6,000 workers directly. If the multiplier is 3.5, how many total jobs are supported?', 21000, 'jobs', 10, '21000', 'Total jobs = 6,000 x 3.5 = 21,000.', 'Multiply direct jobs by the multiplier.']
      ],
      choice: ['Evaluate how sustainable Nissan Sunderland is.', ['It has cut emissions through electric cars and renewable energy, but car production still uses resources and energy', 'It is completely sustainable because it uses no energy or materials', 'It is not sustainable at all because it makes no electric cars', 'It only uses coal power and sends all waste to landfill'], 0, 'Nissan has introduced electric cars, renewable energy and recycling, but car manufacturing still uses resources and energy, so it is not fully sustainable.', 'Look for a balanced judgement with limits.'],
      written: ['Evaluate the contribution of Nissan Sunderland to the UK economy and environment. (9 marks)', [
        ['Location and causes: Washington near Sunderland; grants, EU market, transport and workers attracted Nissan', ['Sunderland', 'Washington', 'grants', 'European market', 'transport', 'workers']],
        ['Economic benefits: 6,000 direct jobs, supply chain and multiplier effect', ['6,000', 'direct jobs', 'supply chain', 'multiplier']],
        ['Wider benefits: exports, skills, infrastructure and attracting other firms', ['exports', 'skills', 'infrastructure', 'other firms']],
        ['Environmental strategies: electric vehicles, renewable energy, battery plant and recycling', ['electric', 'renewable', 'battery', 'recycling', 'solar']],
        ['Limits: branch plant profits leave the UK; car production uses resources and energy', ['branch plant', 'profits', 'resources', 'energy', 'limited']],
        ['Evaluation: Nissan brings major economic benefits and green investment, but environmental and ownership limits remain', ['economic benefits', 'green', 'limits', 'balanced', 'judgement']]
      ], 4, 'Nissan chose Washington near Sunderland because of government grants, access to the European market, good transport and available workers. It employs about 6,000 people directly and supports many more through the supply chain and multiplier effect, while exports, skills and infrastructure benefit the wider region. Nissan has also invested in electric vehicles, renewable energy, a battery plant and recycling. However, it is a branch plant, so profits leave the UK, and car production still uses resources and energy. Nissan brings major economic benefits and green investment, but environmental and ownership limits remain.', 'Cover location and cause, economic benefits, environmental strategies and limits.', 'Finish with a balanced judgement.'],
      recap: 'Nissan Sunderland is a Japanese TNC branch plant attracted by grants, the European market and workers; it brings jobs, exports and green investment but profits leave the UK and car making still uses resources.'
    },
    {
      id: 'uk-rural-change-case-study', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'UK rural change case study: South Cambridgeshire',
      summary: 'UK rural change case study: South Cambridgeshire location, counter-urbanisation causes, effects on villages and responses.',
      caseStudy: true, rich: true, caseStudyName: 'South Cambridgeshire rural change (UK)',
      teach: 'Location: South Cambridgeshire is a rural district in eastern England that surrounds the city of Cambridge. It contains many villages such as Histon, Sawston and Melbourn, farmland and new settlements such as Cambourne and Northstowe. Causes: the district changed because of counter-urbanisation, as people moved from Cambridge and London to villages for larger homes, gardens, cleaner air and good schools. The M11, A14 and A10 give access to Cambridge, London and Stansted airport, while Cambridge has a growing economy in universities, research, biotechnology and digital firms. Retirement migration and second homes also increased demand for housing. Effects: the population grew and became more affluent, but house prices rose far above local wages, so many young people and lower-paid workers cannot afford to live in their villages. Village services such as shops, pubs and post offices declined, traffic increased on narrow roads, and new housing used farmland. Schools and doctors surgeries came under pressure. Responses: the district council and developers have built new settlements such as Northstowe, planned for about 10,000 homes with schools, shops, open space and a guided busway link to Cambridge. A share of homes is affordable housing, and some villages have community shops and neighbourhood plans. These responses provide homes and services, but new building can damage countryside and existing residents may oppose growth. Use the map of the district and a graph of house prices in your answers.',
      examples: [
        'Map of South Cambridgeshire. Step 1 locate Cambridge, the surrounding villages and the M11 and A14. Step 2 explain why villages near Cambridge grew: commuters can reach work quickly. Step 3 evaluate: villages further from the city and without good transport have seen less growth and lose services.',
        'Line graph of house prices. Step 1 describe house prices rising faster than local wages. Step 2 explain the effect: young people move away and lower-paid workers commute long distances. Step 3 evaluate: affordable housing and new settlements can help, but demand for rural homes remains high.',
        'Data table of village services. Step 1 note the number of shops, pubs and post offices falling over 20 years. Step 2 explain why: more people shop in Cambridge or online and travel by car. Step 3 evaluate: community shops and new settlements with services can keep villages viable.'
      ],
      terms: [
        ['rural', 'Relating to the countryside, where land is used mainly for farming, forestry and small settlements.', 'rural area'],
        ['counter-urbanisation', 'The movement of people from cities to villages and rural areas.', 'counter-urbanization'],
        ['commuter', 'A person who travels regularly from home to work, often from a village or suburb into a city.', 'commuters;commuting'],
        ['affordable housing', 'Homes that are priced or rented at a level that lower-income local people can afford.', 'affordable homes']
      ],
      facts: [
        ['Describe where South Cambridgeshire is located.', 'in eastern England around Cambridge;surrounds Cambridge;near the M11 and A14', 'South Cambridgeshire is in eastern England and surrounds the city of Cambridge.', 'Think about the city it surrounds.'],
        ['Explain why counter-urbanisation happened in South Cambridgeshire.', 'people moved from Cambridge and London for larger homes and countryside;good roads and rail to Cambridge;good schools and growing Cambridge jobs', 'People moved for larger homes, countryside, good schools and quick access to Cambridge jobs and London.', 'Think about why families leave cities.'],
        ['State one effect of rural change on South Cambridgeshire villages.', 'high house prices;young people move away;services decline;more traffic;pressure on schools', 'Effects include high house prices, young people moving away, declining services, more traffic and pressure on schools.', 'Think about housing and services.'],
        ['State one response to rural housing pressure in South Cambridgeshire.', 'new settlements such as Northstowe;affordable housing;new schools and services;guided busway', 'Responses include new settlements such as Northstowe, affordable housing, new schools and a guided busway.', 'Think about new homes and transport.']
      ],
      calcs: [
        ['A village population grows from 2,000 to 2,400. Calculate the percentage increase.', 20, '%', 0.1, '20', 'Increase = 400. Percentage increase = 400 / 2,000 x 100 = 20%.', 'Find the increase, divide by the original population.'],
        ['A new development has 500 homes and 20% are affordable. How many affordable homes are there?', 100, 'homes', 1, '100', 'Affordable homes = 20% of 500 = 100.', 'Find 20% of 500.']
      ],
      choice: ['Evaluate the most effective response to housing pressure in rural South Cambridgeshire.', ['Build affordable homes near jobs and public transport, with new schools and services', 'Stop all new housing so villages never change', 'Build only luxury second homes in every village', 'Close village schools and shops to make room for houses'], 0, 'Building affordable homes near jobs and public transport, with schools and services, meets housing need while reducing pressure on existing villages.', 'Which option provides homes and services sustainably?'],
      written: ['Evaluate the effects of counter-urbanisation on rural areas such as South Cambridgeshire. (6 marks)', [
        ['Counter-urbanisation brings new residents, income and demand for local services', ['new residents', 'income', 'demand', 'population growth']],
        ['House prices rise and young local people cannot afford homes', ['house prices', 'afford', 'young people', 'expensive']],
        ['Village services may decline while traffic and pressure on schools increase', ['services decline', 'traffic', 'schools', 'pressure']],
        ['New housing uses farmland and can change the character of villages', ['farmland', 'countryside', 'character', 'greenfield']],
        ['Responses include affordable housing, new settlements and public transport', ['affordable housing', 'new settlements', 'Northstowe', 'public transport', 'busway']],
        ['Evaluation: growth can be managed, but the benefits and costs are uneven between villages', ['managed', 'uneven', 'balanced', 'depends']]
      ], 4, 'Counter-urbanisation brings new residents, income and demand for local services to villages. However, house prices rise so young local people cannot afford homes, and village services may decline while traffic and pressure on schools increase. New housing uses farmland and can change the character of villages. Responses include affordable housing, new settlements such as Northstowe and better public transport. Growth can be managed, but the benefits and costs are uneven between villages.', 'Give positive and negative effects, then evaluate management.', 'Use named examples from the case study.'],
      recap: 'South Cambridgeshire changed through counter-urbanisation: villages gained residents but faced high house prices, service decline and traffic; responses include affordable housing, Northstowe and the guided busway.'
    }
    ,
    {
      id: 'uk-infrastructure-improvements', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'UK infrastructure improvements: HS2 and transport',
      summary: 'Learn why the UK needs infrastructure investment and evaluate HS2 and other major projects.',
      teach: 'Infrastructure is the basic systems and services a country needs, such as roads, railways, airports, ports, broadband, water, energy and power networks. Good infrastructure helps businesses move goods, workers reach jobs and regions attract investment. The UK has congestion on roads and railways, especially around London and major cities, and some northern and rural areas have older or slower connections. HS2 (High Speed 2) is a planned high-speed railway linking London, Birmingham, Crewe and Manchester, with trains continuing to other cities. It is designed to increase rail capacity, cut journey times and support regional growth. Phase 1 between London and Birmingham was approved, but costs rose from about 56 billion pounds to over 100 billion pounds and the later northern sections were scaled back. Advantages include faster journeys, more seats on crowded lines, jobs in construction and regeneration around stations. Disadvantages include the huge cost, destruction of ancient woodland and wildlife habitats, noise and disruption, homes demolished and money that could be spent on hospitals, schools or local transport. Other projects include the Elizabeth line in London, smart motorways, broadband rollout and new energy infrastructure. A cost-benefit analysis table and a map of the route help evaluate whether a project is worth the money.',
      examples: [
        'Cost-benefit table for HS2. Step 1 list benefits: extra rail capacity, shorter journeys, construction jobs and regeneration. Step 2 list costs: over 100 billion pounds, woodland loss, noise and demolition. Step 3 evaluate: benefits are long-term and spread along the route, while costs are immediate and concentrated on affected communities.',
        'Map of the HS2 route. Step 1 describe the route from London through the Midlands to Crewe and Manchester. Step 2 explain why it links these cities: they are major economic centres with crowded rail lines. Step 3 evaluate: the map shows how the route could spread growth, but also how it cuts through countryside and communities.',
        'Journey time graph. Step 1 read the current London to Birmingham time of about 82 minutes and the planned time of about 52 minutes. Step 2 calculate the reduction: 30 minutes, about 37%. Step 3 evaluate: faster journeys are useful, but the main benefit is extra capacity on crowded lines, not just speed.'
      ],
      terms: [
        ['infrastructure', 'The basic systems and services a country needs, such as roads, railways, broadband, water and energy networks.', 'infrastructure projects'],
        ['HS2', 'The planned High Speed 2 railway linking London, the Midlands and northern cities to increase rail capacity and cut journey times.', 'High Speed 2'],
        ['cost-benefit analysis', 'A way of judging a project by comparing its expected benefits with its costs.', 'cost benefit analysis'],
        ['congestion', 'Overcrowding on roads or transport networks, causing delays and slower journeys.', 'traffic congestion']
      ],
      facts: [
        ['Describe the purpose of HS2.', 'to increase rail capacity and cut journey times;link London the Midlands and northern cities;support regional growth', 'HS2 is designed to increase rail capacity, cut journey times and link London, the Midlands and northern cities.', 'Think about capacity, speed and links.'],
        ['Explain why the UK needs to invest in infrastructure.', 'roads and railways are congested;old networks need repair;regions need better links for jobs and investment;broadband and energy need upgrading', 'The UK needs investment because roads and railways are congested, networks are old and regions need better links for jobs and growth.', 'Think about congestion and regional growth.'],
        ['State one advantage of HS2.', 'more rail capacity;shorter journey times;construction jobs;regeneration around stations', 'HS2 would add rail capacity, cut journey times, create construction jobs and support regeneration.', 'Think about trains and jobs.'],
        ['State one disadvantage of HS2.', 'very high cost;loss of ancient woodland;noise and disruption;homes demolished', 'Disadvantages include the very high cost, loss of ancient woodland, noise and disruption and demolished homes.', 'Think about cost and environmental damage.']
      ],
      calcs: [
        ['A London to Birmingham train journey takes 82 minutes. HS2 would reduce it to 52 minutes. Calculate the percentage reduction.', 36.6, '%', 0.2, '36.6', 'Reduction = 82 - 52 = 30 minutes. Percentage reduction = 30 / 82 x 100 = 36.6%.', 'Find the time saved, divide by the original time.'],
        ['A rail project costs 8 billion pounds and is expected to create 40,000 jobs. How many jobs are created per billion pounds spent?', 5000, 'jobs per GBP billion', 10, '5000', 'Jobs per billion = 40,000 / 8 = 5,000 jobs per billion pounds.', 'Divide the jobs by the cost in billions.']
      ],
      choice: ['Evaluate the biggest benefit of HS2.', ['It increases rail capacity and links northern cities to jobs, though the cost is very high', 'It will remove all cars from UK roads', 'It costs nothing and has no environmental impact', 'It only benefits tourists visiting London'], 0, 'HS2 would increase rail capacity and improve links between northern cities and jobs, but the cost is very high and there are environmental costs.', 'Which option gives a balanced benefit?'],
      written: ['Evaluate whether HS2 is the best use of UK government money. (9 marks)', [
        ['HS2 would increase rail capacity and cut journey times', ['capacity', 'journey times', 'faster', 'rail']],
        ['It could support regional growth and create construction jobs', ['regional growth', 'jobs', 'regeneration', 'northern']],
        ['Costs are very high and have risen above 100 billion pounds', ['cost', '100 billion', 'expensive', 'over budget']],
        ['Environmental costs include ancient woodland loss, noise and demolished homes', ['woodland', 'noise', 'homes', 'environment']],
        ['Money could be spent on hospitals, schools or local transport instead', ['hospitals', 'schools', 'local transport', 'alternative']],
        ['Evaluation: benefits are long-term but costs are high, so the decision depends on priorities and better local links', ['long-term', 'priorities', 'depends', 'judgement', 'balanced']]
      ], 4, 'HS2 would increase rail capacity, cut journey times and could support regional growth and construction jobs in northern cities. However, costs are very high and have risen above 100 billion pounds, and the route damages ancient woodland, causes noise and demolishes homes. The same money could be spent on hospitals, schools or local transport. The benefits are long-term, but the costs are high, so the decision depends on government priorities and whether cheaper local links could deliver similar benefits.', 'Give benefits and costs, then compare with alternative spending.', 'Finish with a clear judgement about priorities.'],
      recap: 'Infrastructure such as HS2 aims to increase rail capacity and link cities, but it is very expensive and damages woodland and communities, so cost-benefit analysis is needed.'
    },
    {
      id: 'uk-north-south-divide', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'The UK north-south divide',
      summary: 'Learn what the north-south divide is, why it exists, how it is measured and how it can be reduced.',
      teach: 'The north-south divide is the economic and social gap between the wealthier south-east of England, especially London, and the poorer north of England, the Midlands and parts of Wales. The south-east has higher GVA per head, wages, employment, house prices and life expectancy, and attracts most investment in finance, technology and quaternary industries. The north and Midlands have lower incomes and productivity, more former industrial areas and higher unemployment. Causes include deindustrialisation of coal, steel, shipbuilding and textiles; agglomeration, where firms and skilled workers cluster in London; higher spending on transport and research in the south-east; and historical investment patterns. The divide is shown on a choropleth map of GVA per head and in a table comparing wages and house prices. Government policies to reduce it include the Northern Powerhouse, levelling up funding, freeports, HS2 and investment in northern universities, transport and skills. These can create jobs and improve infrastructure, but progress is slow and some funding is short-term. Geographers evaluate whether the divide is narrowing or widening and whether investment should be targeted at the poorest places.',
      examples: [
        'Choropleth map of GVA per head. Step 1 describe the pattern: the darkest areas are London and the south-east, while parts of Wales, the north-east and the Midlands are lighter. Step 2 explain: finance, technology and quaternary jobs cluster in London. Step 3 evaluate: the map shows regional inequality, but it hides poorer areas inside wealthy regions.',
        'Table comparing two regions. Step 1 note the South East has GVA per head of 35,000 pounds and the North East 22,000 pounds. Step 2 calculate the gap: 13,000 pounds, so the South East is about 59% higher. Step 3 explain the consequences: lower wages and fewer opportunities can cause young people to migrate south.',
        'Evaluation of policies. Step 1 list policies: Northern Powerhouse, levelling up, freeports and HS2. Step 2 explain how they help: transport, skills and investment attract firms. Step 3 evaluate: benefits take years and may not reach the poorest towns without local control and long-term funding.'
      ],
      terms: [
        ['north-south divide', 'The economic and social gap between the wealthier south-east of England and the poorer north, Midlands and parts of Wales.', 'north south divide'],
        ['gross value added (GVA)', 'The value of goods and services produced in an area, used to measure its economic output.', 'GVA'],
        ['levelling up', 'Government policy aimed at reducing regional inequality by investing in poorer regions of the UK.', 'levelling-up'],
        ['agglomeration', 'The clustering of businesses and workers in one place, which creates jobs and growth but can increase regional inequality.', 'agglomeration economies']
      ],
      facts: [
        ['Describe what is meant by the north-south divide.', 'the economic and social gap between the wealthier south-east and poorer north;regional inequality between south-east and north', 'The north-south divide is the economic and social gap between the wealthier south-east and the poorer north and Midlands.', 'Think about regional differences in income.'],
        ['Explain why the north-south divide exists.', 'deindustrialisation hit northern industry;investment and skilled workers cluster in London;agglomeration;transport spending', 'Deindustrialisation hit northern industry, while investment, skilled workers and transport spending cluster in London and the south-east.', 'Think about old industry and London growth.'],
        ['State one indicator of the north-south divide.', 'GVA per head;wages;house prices;life expectancy;unemployment', 'Indicators include GVA per head, wages, house prices, life expectancy and unemployment.', 'Think about income and health data.'],
        ['State one policy aimed at reducing the north-south divide.', 'Northern Powerhouse;levelling up;freeports;HS2;investment in northern transport and skills', 'Policies include the Northern Powerhouse, levelling up, freeports, HS2 and investment in northern transport and skills.', 'Think about government regional policies.']
      ],
      calcs: [
        ['GVA per head is 35,000 pounds in the South East and 22,000 pounds in the North East. Calculate the difference.', 13000, 'pounds', 1, '13000', 'Difference = 35,000 - 22,000 = 13,000 pounds.', 'Subtract the lower value from the higher value.'],
        ['A house costs 300,000 pounds in the South East and 150,000 pounds in the North East. What percentage of the South East price is the North East price?', 50, '%', 0.1, '50', 'Percentage = 150,000 / 300,000 x 100 = 50%.', 'Divide the North East price by the South East price.']
      ],
      choice: ['Evaluate the best way to reduce the north-south divide.', ['Long-term investment in skills, transport and businesses in northern towns with local control', 'Ignore northern towns and invest only in London', 'Give every northern worker a one-off cash payment', 'Move all government jobs out of the UK'], 0, 'Long-term investment in skills, transport and businesses, with local control, can create lasting jobs and raise productivity in northern towns.', 'Which option builds long-term local economic strength?'],
      written: ['Evaluate the extent to which the north-south divide still matters in the UK. (9 marks)', [
        ['The divide is shown by higher GVA, wages and house prices in the south-east', ['GVA', 'wages', 'house prices', 'south-east']],
        ['Causes include deindustrialisation and agglomeration in London', ['deindustrialisation', 'agglomeration', 'London', 'investment']],
        ['Consequences include lower opportunities and migration of young people', ['opportunities', 'migration', 'young people', 'unemployment']],
        ['Policies such as levelling up, Northern Powerhouse and HS2 aim to reduce the gap', ['levelling up', 'Northern Powerhouse', 'HS2', 'freeports']],
        ['Some northern cities have grown, but progress is uneven and slow', ['some northern cities', 'uneven', 'slow', 'progress']],
        ['Evaluation: the divide still matters, though it is not a simple line and some places are improving', ['still matters', 'not a simple line', 'improving', 'judgement']]
      ], 4, 'The north-south divide is shown by higher GVA, wages and house prices in the south-east than in the north and Midlands. It is caused by deindustrialisation in the north and the clustering of investment and skilled workers in London. Consequences include fewer opportunities and the migration of young people south. Policies such as levelling up, the Northern Powerhouse, freeports and HS2 aim to reduce the gap. Some northern cities have grown, but progress is uneven and slow. The divide still matters, though it is not a simple line and some places are improving.', 'Use data and named policies, then judge how far the divide persists.', 'Balance evidence of the gap with evidence of improvement.'],
      recap: 'The north-south divide is the gap in GVA, wages and opportunities between the south-east and the north and Midlands; deindustrialisation and agglomeration cause it, and levelling up and HS2 aim to reduce it.'
    },
    {
      id: 'uk-role-in-world', sec: 'p2-economic', sp: ['3.2.2'], diff: 'core',
      title: 'The UK role in the world',
      summary: 'Learn how the UK is connected to the world through trade, the Commonwealth, international organisations, culture and soft power.',
      teach: 'The UK is a globally connected country. It trades goods and services with the EU, USA, China and many other countries, exporting cars, medicines, financial services, creative industries and education, and importing food, fuel, electronics and clothing. The balance of trade is the difference between export earnings and import spending; the UK usually has a trade deficit in goods but a surplus in services. The UK is a member of international organisations including the United Nations, NATO, the G7, the World Trade Organization and the Commonwealth, a group of 56 mostly former British Empire countries. The Commonwealth links the UK to countries such as India, Canada, Nigeria and Australia through trade, education, law and culture. The UK also has soft power: its language, universities, BBC, music, sport, tourism, legal system and financial centre attract influence without force. It gives aid and sends peacekeepers and experts abroad. A map of UK trade flows and a table of exports and imports show these links. The UK role brings income and influence, but it also faces competition, trade barriers after Brexit and criticism over aid and historical legacy.',
      examples: [
        'Trade flow map. Step 1 describe the main trade partners: the EU, USA and China are among the largest. Step 2 explain why: geography, shared language and law, and membership of global markets. Step 3 evaluate: trade links bring income but make the UK vulnerable to global slowdowns and trade barriers.',
        'Table of trade. Step 1 read exports of 400 billion pounds and imports of 450 billion pounds. Step 2 calculate the balance of trade: a deficit of 50 billion pounds. Step 3 explain why services often have a surplus: UK finance, insurance and creative firms sell abroad.',
        'Photograph of a global city such as London. Step 1 identify features: offices, universities, museums, airports and diverse communities. Step 2 explain soft power: people around the world study, visit, watch and do business in the UK. Step 3 evaluate: soft power is hard to measure and can be damaged by political decisions.'
      ],
      terms: [
        ['trade', 'The buying and selling of goods and services between countries.', 'trading'],
        ['Commonwealth', 'A voluntary group of 56 countries, mostly former British Empire countries, that work together on trade, education and development.', 'the Commonwealth'],
        ['soft power', 'The ability to influence other countries through culture, language, values and reputation rather than force.', 'soft-power'],
        ['balance of trade', 'The difference between the value of a country exports and its imports; a surplus means exports are higher, a deficit means imports are higher.', 'trade balance']
      ],
      facts: [
        ['Describe the UK pattern of trade.', 'trades with the EU USA and China;imports food fuel and electronics;exports services and manufactured goods', 'The UK trades with the EU, USA and China, importing food, fuel and electronics and exporting services and manufactured goods.', 'Think about partners and products.'],
        ['Explain how Commonwealth links help the UK.', 'shared language and legal systems;trade and investment links;education and cultural ties;aid and development cooperation', 'Commonwealth links help through shared language and law, trade and investment, education and cultural ties.', 'Think about shared history and language.'],
        ['State one international organisation the UK belongs to.', 'United Nations;NATO;G7;World Trade Organization;Commonwealth', 'The UK belongs to the United Nations, NATO, the G7, the WTO and the Commonwealth.', 'Think about global groups.'],
        ['State one example of UK soft power.', 'English language;universities;BBC;music and sport;tourism;legal system;London financial centre', 'Examples include the English language, universities, the BBC, music, sport, tourism and the legal system.', 'Think about culture and reputation.']
      ],
      calcs: [
        ['UK exports are worth 400 billion pounds and imports are worth 450 billion pounds. Calculate the balance of trade.', -50, 'GBP billion', 0.1, '-50', 'Balance = exports - imports = 400 - 450 = -50, a deficit of 50 billion pounds.', 'Subtract imports from exports.'],
        ['The UK spends 0.5% of its GNI on aid. If GNI is $3 trillion, how much aid is spent?', 15, 'USD billion', 0.1, '15', 'Aid = 0.5% of 3,000 billion = $15 billion.', 'Find 0.5% of $3 trillion.']
      ],
      choice: ['Evaluate the UK most important role in the world.', ['Its financial, university and cultural influence gives global soft power, but trade and diplomacy also matter', 'It has no trade or diplomatic links with other countries', 'It relies only on its armed forces and has no cultural influence', 'It is only important because of its large population'], 0, 'UK finance, universities, language and culture give it global soft power, while trade and diplomacy are also important parts of its role.', 'Look for a balanced answer about influence.'],
      written: ['Explain how the UK is globally connected. (4 marks)', [
        ['Trade in goods and services with the EU, USA and China', ['trade', 'exports', 'imports', 'EU', 'China']],
        ['Membership of international organisations such as the UN, NATO and G7', ['United Nations', 'UN', 'NATO', 'G7', 'Commonwealth']],
        ['Commonwealth links through language, law and education', ['Commonwealth', 'language', 'law', 'education']],
        ['Soft power through universities, culture, tourism and the BBC', ['soft power', 'universities', 'culture', 'tourism', 'BBC']],
        ['Aid, investment and TNCs link the UK to other economies', ['aid', 'investment', 'TNCs', 'migrants']]
      ], 4, 'The UK trades goods and services with the EU, USA and China. It belongs to international organisations such as the UN, NATO, the G7 and the Commonwealth, which link it to other countries through language, law and education. UK soft power comes from universities, culture, tourism and the BBC. Aid, investment and TNCs also connect the UK economy to the rest of the world.', 'Use trade, organisations, culture and aid as separate points.', 'Give named examples of each connection.'],
      recap: 'The UK is globally connected through trade, the Commonwealth, the UN, NATO and the G7, and soft power from its language, universities, culture and finance.'
    },
    {
      id: 'uk-economic-futures-evaluate', sec: 'p2-economic', sp: ['3.2.2'], diff: 'stretch',
      title: 'The future of the UK economy: opportunities and challenges',
      summary: 'Evaluate the UK economic future, including strengths, challenges, green growth, productivity and regional inequality.',
      teach: 'The UK economy has strengths that can support future growth: world-class universities and research, a global financial centre, strong legal and accounting systems, the English language, creative and digital industries, renewable energy such as offshore wind, and trade links around the world. However, it faces serious challenges. Productivity (output per hour worked) is lower than in some competitor countries, which limits wage growth. Regional inequality remains, with London and the south-east much richer than many northern and coastal towns. An ageing population increases spending on pensions and healthcare, while Brexit has added trade friction with the EU. Energy costs, global competition, climate change and the need to reach net zero also shape the future. Possible strategies include investing in skills and apprenticeships, improving transport and broadband, levelling up poorer regions, supporting green industries such as wind, batteries and heat pumps, building more affordable homes, and signing new trade deals. A line graph of productivity and a table of green jobs show possible futures. Geographers evaluate these strategies by asking whether they raise productivity, reduce inequality and protect the environment at the same time.',
      examples: [
        'Line graph of productivity. Step 1 describe UK output per hour growing more slowly than in the USA or Germany. Step 2 explain the causes: lower business investment, skills shortages and regional inequality. Step 3 evaluate: investment in training, technology and infrastructure could raise productivity and wages.',
        'Table of green jobs. Step 1 read green jobs rising from 400,000 to a projected 600,000. Step 2 explain where they come from: offshore wind, solar, batteries, insulation and electric vehicles. Step 3 evaluate: green growth can create jobs and cut emissions, but workers need retraining and some traditional industries will decline.',
        'Evaluation of regional policy. Step 1 describe the north-south gap in GVA and wages. Step 2 explain how levelling up, transport and local skills can attract investment. Step 3 evaluate: success depends on long-term funding, local leadership and connecting poorer towns to growing cities.'
      ],
      terms: [
        ['productivity', 'The amount of output produced per worker or per hour worked.', 'productivity growth'],
        ['net zero', 'The target of balancing the greenhouse gases released with those removed so the net amount is zero.', 'net-zero'],
        ['green economy', 'Economic activity based on low-carbon and renewable goods and services, such as wind power, batteries and insulation.', 'green growth'],
        ['global competitiveness', 'The ability of a country firms to sell goods and services successfully against firms in other countries.', 'competitiveness']
      ],
      facts: [
        ['Describe one strength of the UK economy for the future.', 'world-class universities and research;global financial centre;creative and digital industries;offshore wind;English language', 'Strengths include universities and research, finance, creative and digital industries, offshore wind and the English language.', 'Think about knowledge, finance and energy.'],
        ['Explain why low productivity is a problem for the UK economy.', 'it limits wage growth;output per hour is lower than competitors;lower tax revenue for public services', 'Low productivity limits wage growth and tax revenue because workers produce less output per hour than in competitor countries.', 'Think about output per hour and wages.'],
        ['State one challenge facing the UK economy.', 'regional inequality;ageing population;Brexit trade friction;energy costs;climate change;skills shortages', 'Challenges include regional inequality, an ageing population, trade friction, energy costs, climate change and skills shortages.', 'Think about regions, ageing and trade.'],
        ['State one strategy to improve the UK economic future.', 'invest in skills and apprenticeships;improve transport and broadband;support green industries;levelling up;trade deals', 'Strategies include investing in skills, transport and broadband, supporting green industries, levelling up and new trade deals.', 'Think about skills, infrastructure and green jobs.']
      ],
      calcs: [
        ['UK output per hour is 40 pounds, while a competitor produces 30 pounds per hour. Calculate how much higher UK output is as a percentage of the competitor.', 33.3, '%', 0.2, '33.3', 'Difference = 10. Percentage = 10 / 30 x 100 = 33.3%.', 'Divide the difference by the competitor value.'],
        ['Green jobs are projected to rise from 400,000 to 600,000. Calculate the percentage increase.', 50, '%', 0.1, '50', 'Increase = 200,000. Percentage increase = 200,000 / 400,000 x 100 = 50%.', 'Find the increase, divide by the original number.']
      ],
      choice: ['Evaluate the most important priority for the future of the UK economy.', ['Invest in skills, transport and green industries to raise productivity and reduce regional inequality', 'Cut all spending on education and research', 'Ignore climate change and rely only on fossil fuels', 'Stop all trade with other countries'], 0, 'Investing in skills, transport and green industries can raise productivity, create jobs and reduce regional inequality while supporting net zero.', 'Which option addresses productivity, inequality and the environment?'],
      written: ['Evaluate the opportunities and challenges facing the UK economy in the future. (9 marks)', [
        ['Strengths include universities, finance, creative industries and offshore wind', ['universities', 'finance', 'creative', 'offshore wind', 'research']],
        ['Low productivity and skills shortages limit growth and wages', ['productivity', 'skills shortages', 'wages', 'output per hour']],
        ['Regional inequality and an ageing population create pressure', ['regional inequality', 'ageing', 'north-south', 'pensions']],
        ['Brexit trade friction, energy costs and climate change are challenges', ['Brexit', 'trade friction', 'energy costs', 'climate change', 'net zero']],
        ['Strategies include skills, infrastructure, levelling up and green jobs', ['skills', 'infrastructure', 'levelling up', 'green jobs', 'apprenticeships']],
        ['Evaluation: the future depends on long-term investment that raises productivity and reduces inequality while reaching net zero', ['long-term', 'productivity', 'inequality', 'net zero', 'judgement']]
      ], 4, 'The UK has strengths in universities, finance, creative industries and offshore wind. However, low productivity and skills shortages limit growth and wages, while regional inequality and an ageing population create pressure. Brexit trade friction, energy costs and climate change add challenges. Strategies include investing in skills and apprenticeships, improving infrastructure, levelling up poorer regions and supporting green jobs. The future depends on long-term investment that raises productivity and reduces inequality while reaching net zero.', 'Balance strengths, challenges and strategies, then judge.', 'Use the command word evaluate to weigh opportunities against challenges.'],
      recap: 'The UK future economy depends on raising productivity, reducing regional inequality and investing in green industries and skills while managing ageing, trade friction and climate change.'
    }
  ];
});
