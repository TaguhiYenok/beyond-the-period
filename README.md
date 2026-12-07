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
python3 -m http.server 8000
```

On Windows, if `python3` is unavailable, use:

```bash
py -m http.server 8000
```

### 3. Open the website

Visit [http://localhost:8000](http://localhost:8000) in your browser.

Keep the terminal running while using the site. Press `Ctrl+C` to stop the server.

### Updating local data

The dashboard reads CSV files from the `data/` directory. After editing a CSV file, refresh the browser. Keep the existing column names and data formats unless you also update the corresponding parsing logic in `script.js`.

## Project Features

- **Interactive World Map:** Visualize and explore country-level menstrual health data.
- **Country Comparisons:** Compare menstrual health indicators across countries.
- **Take Action:** Find educational resources, organizations, and opportunities to support menstrual equity.

## Data Sources

The project menstrual health indicators come from the [UNICEF/WHO JMP Report 2025](https://data.unicef.org/resources/jmp-report-2025/). The period-pad price and income indicators come from the resources listed below and on the site.

## Project Status & Maintenance Note

Developed at UC San Diego for CSE 194 / CSE 291A course project. Last updated 12/7/2026.

This site will be maintained and updated with new data as it's released. Contact the team ([Ishi Singh](mailto:nishi@ucsd.edu), [Taguhi Yenokyan](mailto:tyenokyan@ucsd.edu), and [Sydney Zhang](mailto:syz001@ucsd.edu)) with questions or issues.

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

Our various data sources do not always overlap with others for the same year and country, so direct comparison across our various indicators for a specfiic country using the data cards below the main visualization is not always available or possible. Each data source also doesn't cover every country or the same set of years, but by selecting an indicator and a year, accurate and available data is presented on the map. We prioritized utilizing reliable, accessible data that could help us to achieve our goal of raising awareness about menstrual health inequality, rather than limiting ourselves to exclusively using data without any gaps. Data is as fresh as 2024, with most data sources also including data from previous years.

## Designated Contact Person

1. Taguhi Yenokyan [tyenokyan@ucsd.edu](mailto:tyenokyan@ucsd.edu)
2. Ishi Singh: [nishi@ucsd.edu](mailto:nishi@ucsd.edu)
3. Sydney Zhang: [syz001@ucsd.edu](mailto:syz001@ucsd.edu)

## Outreach

Our team reached out to an organization called PERIOD, they are a global youth-led nonprofit dedicated to eradicating period poverty and menstrual stigma through service, education, and advocacy. By partnering with community chapters and grassroots networks, PERIOD. distributes millions of period products to underserved communities and pushes for systemic policy changes, such as eliminating the tampon tax and requiring free menstrual supplies in schools. We chose to share Beyond the Period with them because our interactive dashboard supports their mission to address global menstrual health disparities and economic barriers and can serve as a helpful educational and advocacy reference for their team and student chapters. Below is the outreach email we sent to them and we have not yet received a response.

<img width="1397" height="597" alt="image" src="https://github.com/user-attachments/assets/8bb06ab7-e126-41eb-8b12-969f271817e4" />


## AI Use Disclosure

Artificial intelligence (AI) tools were used to support the development of this project, specifically to assist in converting initial UI/UX wireframes into functional HTML/CSS/JS code structures and to help curate international resource links for developing regions. All AI-assisted code and content were reviewed and verified by the team.
