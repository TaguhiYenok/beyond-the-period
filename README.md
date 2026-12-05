# Beyond the Period: Mapping Global Menstrual Health Inequality

## Overview

Beyond the Period is an interactive data visualization project designed to raise awareness about period poverty and menstrual health inequality around the world.

Our goal is to combine publicly available data from sources such as UNICEF and the World Bank to create a centralized dataset and an interactive website where users can explore menstrual health access across countries.

## Local Setup and Run Instructions

This project is a static HTML, CSS, and JavaScript website. It has no npm or Python package dependencies, but it should be served over HTTP rather than opened directly from `index.html` so the browser can load the CSV files.

### Prerequisites

- A modern web browser
- Git
- Python 3 (for the recommended local web server)
- An internet connection for the Plotly and Papa Parse libraries loaded from CDNs

### 1. Clone the repository

```bash
git clone https://github.com/TaguhiYenok/beyond-the-period.git
cd beyond-the-period
```

### 2. Start a local web server

From the repository root, run:

```bash
python3 -m http.server 8765
```

On Windows, if `python3` is unavailable, use:

```bash
py -m http.server 8765
```

### 3. Open the website

Visit [http://localhost:8765](http://localhost:8765) in your browser.

Keep the terminal running while using the site. Press `Ctrl+C` to stop the server.

### Optional: Use the VS Code Live Server extension

You can also serve the repository with the VS Code Live Server extension:

1. Open the repository folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.

### Updating local data

The dashboard reads CSV files from the `data/` directory. After editing a CSV file, refresh the browser. Keep the existing column names and data formats unless you also update the corresponding parsing logic in `script.js`.

## Project Features

- **Menstrual Health Inequality (MHI) Score:** A proposed country-level metric measuring access to menstrual products, sanitation, and private facilities. Higher scores indicate better access.
- **Interactive World Map:** Visualize and explore country-level MHI scores.
- **Country Comparisons:** Compare menstrual health indicators across countries.
- **Additional Visualizations:** Explore charts and graphs highlighting global inequalities.
- **Take Action:** Find educational resources, organizations, and opportunities to support menstrual equity.

## Data Sources

The project menstrual health indicators come from the [UNICEF/WHO JMP Report 2025](https://data.unicef.org/resources/jmp-report-2025/). The period-pad price and income indicators come from the resources listed below. Scoring methodology and limitations are documented as the project develops.

## Technologies

- Python for data cleaning and score calculations
- HTML, CSS, and JavaScript for the website
- GitHub for version control and collaboration
- Netlify or a similar service for website deployment

## Project Status & Maintenance Note

Developed at UC San Diego for CSE 194 / CSE 291A course project. This site will not be maintained or updated with newly released data. Contact Imani Munyaka (UCSD professor) with questions or issues.

## Methodology

The MHI score is a proposed project-specific measure, not an official published index. Its methodology, data coverage, and limitations will be documented before scores are released.

## Resources

1. [UNICEF/WHO JMP 2025 Report](https://data.unicef.org/resources/jmp-report-2025/)
2. [UNICEF: Water, Sanitation and Hygiene (WASH)](https://www.unicef.org/water-sanitation-and-hygiene-wash)
3. [World Bank: Menstrual Material Use Indicator](https://genderdata.worldbank.org/en/indicator/sg-mhg-umdp-zs)
4. [The Cost of Having a Period in 2024](https://www.ibmnc.org/global-report-the-cost-of-having-a-period-in-2024/)
5. [WHO: Global Report Reveals Major Gaps in Menstrual Health and Hygiene in Schools](https://www.who.int/news/item/28-05-2024-global-report-reveals-major-gaps-in-menstrual-health-and-hygiene-in-schools)
6. [WHO: Menstrual Health](https://www.who.int/news-room/fact-sheets/detail/menstrual-health)
7. [2025 State of the Period Study](https://period.org/uploads/2025-State-of-the-Period-Study.pdf)
8. [Our World in Data: Incomes Across the Distribution](https://ourworldindata.org/grapher/incomes-across-distribution-wb?indicator=mean&decile=nan&period=day&survey_comparability=no_spells)
9. [The Pad Project](https://thepadproject.org/donate/)
10. [Days for Girls](https://www.daysforgirls.org/volunteer/)
11. [Global Menstrual Collective](https://www.globalmenstrualcollective.org/)

## Limitations Note

Our various data sources do not always overlap with others for the same year and country, so direct comparison across our various indicators for a specfiic country using the data cards below the main visualization is not always possible. Each data source also doesn't cover every country or the same set of years, but by selecting an indicator and a year, accurate and available data is presented on the map. We prioritized utilizing reliable, accessible data that could help us to achieve our goal of raising awareness about menstrual health inequality, rather than relying on data without any gaps. Data is as fresh as 2024, with many data sources also including data from previous years.

## Designated Contact Person
