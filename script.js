
/* ==========================================
   BEYOND THE PERIOD
   Global Menstrual Health Dashboard
   ========================================== */

// ==========================================
// 1. CONFIGURATION
// ==========================================

const DATA_FILE =
    "data/beyond_the_period_unicef_menstrual_health_all_years.csv";

const WORLD_BANK_DATA_FILE =
    "data/world_bank_menstrual_material_rates.csv";

const PERIOD_PAD_DATA_FILE =
    "data/period_pad_prices_by_country_2024.csv";

const INCOME_DATA_FILE =
    "data/beyond_the_period_income_by_country_year.csv";

const WORLD_BANK_VALUE_COLUMN =
    "Women and girls who use menstrual materials " +
    "(% of women and girls ages 15-49 who had a menstrual period within the last year)";

// Dashboard state
let menstrualData = [];
let worldBankData = [];
let periodPadData = [];
let incomeData = [];

let selectedCountry = "";
let selectedYear = null;

// Available indicators
const indicators = {

    materials_total: {
        label: "Menstrual Material Use (existing project dataset)",
        dataSource: "project",
        field: "materials_total",
        maxValue: 100,
        description:
            "Percentage reporting menstrual material use"
    },

    world_bank_materials: {
        label: "Menstrual Material Use (World Bank)",
        dataSource: "worldBank",
        field: "value",
        maxValue: 100,
        description:
            "Women and girls ages 15–49 who had a menstrual period " +
            "in the last year and use menstrual materials"
    },

    period_pad_costs: {
        label: "Cheapest Period Pad Price and Lifetime Cost (2024)",
        dataSource: "periodPads",
        field: "pricePerPad",
        additionalFields: ["lifetimeCost"],
        maxValue: 0.25,
        maxValues: {
            lifetimeCost: 3000
        },
        currency: true,
        description:
            "Price of the cheapest pad and estimated lifetime pad cost"
    },

    private_total: {
        label: "Access to a Private Place",
        dataSource: "project",
        field: "private_total",
        maxValue: 100,
        description:
            "Percentage with a private place to wash and change"
    },

    participation_total: {
        label: "Participation in Daily Activities",
        dataSource: "project",
        field: "participation_total",
        maxValue: 100,
        description:
            "Percentage reporting participation during menstruation"
    }
};


// ==========================================
// 2. INITIALIZE APPLICATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    loadData();
});


// ==========================================
// 3. CSV LOADING HELPER
// ==========================================

function loadCSV(file) {

    return new Promise((resolve, reject) => {

        Papa.parse(file, {

            download: true,
            header: true,
            skipEmptyLines: true,

            complete: function(results) {

                if (results.errors.length > 0) {
                    console.warn(
                        `CSV warnings for ${file}:`,
                        results.errors
                    );
                }

                resolve(results.data);
            },

            error: function(error) {
                reject(error);
            }
        });
    });
}


// ==========================================
// 4. LOAD ALL DATA SOURCES
// ==========================================

async function loadData() {

    try {

        // Load the three existing required datasets
        const [
            menstrualRows,
            worldBankRows,
            periodPadRows
        ] = await Promise.all([

            loadCSV(DATA_FILE),

            loadCSV(WORLD_BANK_DATA_FILE),

            loadCSV(PERIOD_PAD_DATA_FILE)

        ]);

        // ----------------------------------
        // UNICEF menstrual health data
        // ----------------------------------

        menstrualData = menstrualRows

            .filter(row =>
                row.country &&
                row.iso3 &&
                String(row.year).trim() !== "" &&
                Number.isFinite(Number(row.year))
            )

            .map(row => ({
                ...row,

                country: row.country.trim(),

                iso3: row.iso3.trim().toUpperCase(),

                year: Number(row.year)
            }));


        // ----------------------------------
        // World Bank menstrual material use
        // ----------------------------------

        worldBankData = worldBankRows

            .filter(row =>
                row.Economy &&
                row["Economy Code"] &&
                String(row.Year).trim() !== "" &&
                Number.isFinite(Number(row.Year))
            )

            .map(row => ({
                country: row.Economy.trim(),

                iso3: row["Economy Code"]
                    .trim()
                    .toUpperCase(),

                year: Number(row.Year),

                value: row[WORLD_BANK_VALUE_COLUMN]
            }));


        // ----------------------------------
        // Period pad prices and lifetime cost
        // ----------------------------------

        periodPadData = periodPadRows

            .filter(row =>
                row.Economy &&
                row["Economy Code"] &&
                String(row.Year).trim() !== "" &&
                Number.isFinite(Number(row.Year))
            )

            .map(row => ({
                country: row.Economy.trim(),

                iso3: row["Economy Code"]
                    .trim()
                    .toUpperCase(),

                year: Number(row.Year),

                pricePerPad:
                    row["Price per cheapest pad (USD)"],

                lifetimeCost:
                    row["Lifetime cost of having a period (USD)"]
            }));


        // Verify required datasets loaded
        if (
            menstrualData.length === 0 ||
            worldBankData.length === 0 ||
            periodPadData.length === 0
        ) {

            showError(
                "One or more required datasets are empty. " +
                "Check the CSV files and column names."
            );

            return;
        }


        // ----------------------------------
        // NEW: World Bank income data
        // ----------------------------------

        // Income is optional: the original dashboard
        // should still function if its CSV fails.

        try {

            const incomeRows =
                await loadCSV(INCOME_DATA_FILE);

            incomeData = incomeRows

                .filter(row =>
                    row.iso3 &&
                    String(row.year).trim() !== "" &&
                    Number.isFinite(Number(row.year))
                )

                .map(row => ({

                    country: (row.country || "").trim(),

                    iso3: row.iso3
                        .trim()
                        .toUpperCase(),

                    year: Number(row.year),

                    dailyIncome: getNumericValue(
                        row.income_consumption_per_day_2021_intl
                    )
                }))

                .filter(row =>
                    row.dailyIncome !== null &&
                    row.dailyIncome >= 0
                );

            console.log(
                "Income records loaded:",
                incomeData.length
            );

        } catch (incomeError) {

            console.warn(
                "Income dataset could not be loaded:",
                incomeError
            );

            incomeData = [];
        }


        console.log(
            "UNICEF records:",
            menstrualData.length
        );

        console.log(
            "World Bank menstrual material records:",
            worldBankData.length
        );

        console.log(
            "Period pad records:",
            periodPadData.length
        );

        // Initialize dashboard
        populateCountryDropdown();
        populateYearDropdown();
        initializeDashboard();

    } catch (error) {

        console.error(
            "Error loading dashboard datasets:",
            error
        );

        showError(
            "Unable to load the dashboard data. " +
            "Check your CSV filenames and GitHub paths."
        );
    }
}


// ==========================================
// 5. YEAR SELECTOR
// ==========================================

function populateYearDropdown() {

    const yearSelect =
        document.getElementById("year-select");

    const indicator =
        document.getElementById("indicator-select").value;

    const indicatorConfig =
        indicators[indicator];

    if (!indicatorConfig) {
        return;
    }

    const sourceData =
        getIndicatorSourceData(indicatorConfig);

    // Find years with valid values
    const years = [

        ...new Set(

            sourceData

                .filter(row =>
                    isValidIndicatorRow(
                        row,
                        indicatorConfig
                    )
                )

                .map(row => row.year)
        )

    ].sort((a, b) => b - a);

    yearSelect.innerHTML = "";

    if (years.length === 0) {

        const option =
            document.createElement("option");

        option.value = "";

        option.textContent =
            "No data years available";

        yearSelect.appendChild(option);

        selectedYear = null;

        return;
    }

    years.forEach(year => {

        const option =
            document.createElement("option");

        option.value = String(year);

        option.textContent = String(year);

        yearSelect.appendChild(option);
    });

    // Keep previous year if available
    selectedYear = years.includes(selectedYear)
        ? selectedYear
        : years[0];

    yearSelect.value = String(selectedYear);
}


// ==========================================
// 6. COUNTRY SELECTOR
// ==========================================

function populateCountryDropdown() {

    const countrySelect =
        document.getElementById("country-select");

    const countryMap = new Map();

    // Preserve existing country sources
    [
        menstrualData,
        worldBankData,
        periodPadData,
        incomeData
    ].forEach(sourceData => {

        sourceData.forEach(row => {

            if (
                row.iso3 &&
                !countryMap.has(row.iso3)
            ) {

                countryMap.set(
                    row.iso3,
                    row.country
                );
            }
        });
    });

    const countries = [
        ...countryMap.entries()
    ].sort((a, b) =>
        a[1].localeCompare(b[1])
    );

    countrySelect.innerHTML =
        '<option value="">Choose a country</option>';

    countries.forEach(([iso3, name]) => {

        const option =
            document.createElement("option");

        option.value = iso3;

        option.textContent = name;

        countrySelect.appendChild(option);
    });
}


// ==========================================
// 7. INITIALIZE DASHBOARD EVENTS
// ==========================================

function initializeDashboard() {

    const indicatorSelect =
        document.getElementById("indicator-select");

    const yearSelect =
        document.getElementById("year-select");

    const countrySelect =
        document.getElementById("country-select");


    indicatorSelect.addEventListener("change", () => {

        populateYearDropdown();

        updateMap();

        updateSelectedCountry();
    });


    yearSelect.addEventListener("change", event => {

        selectedYear = Number(event.target.value);

        updateMap();

        updateSelectedCountry();
    });


    countrySelect.addEventListener("change", event => {

        selectCountry(event.target.value);
    });


    clearCountryStats();

    updateMap();
}


// ==========================================
// 8. DATA HELPER FUNCTIONS
// ==========================================

function getNumericValue(value) {

    if (
        value === null ||
        value === undefined ||
        String(value).trim() === ""
    ) {
        return null;
    }

    const number = Number(value);

    return Number.isFinite(number)
        ? number
        : null;
}


function getIndicatorSourceData(indicatorConfig) {

    switch (indicatorConfig.dataSource) {

        case "worldBank":
            return worldBankData;

        case "periodPads":
            return periodPadData;

        default:
            return menstrualData;
    }
}


function isValidIndicatorRow(row, indicatorConfig) {

    const fields = [
        indicatorConfig.field,
        ...(indicatorConfig.additionalFields || [])
    ];

    return fields.every(field => {

        const value = getNumericValue(row[field]);

        const maxValue =
            indicatorConfig.maxValues?.[field] ??
            indicatorConfig.maxValue;

        return (
            value !== null &&
            value >= 0 &&
            value <= maxValue
        );
    });
}


function formatPercentage(value) {

    const number = getNumericValue(value);

    if (
        number === null ||
        number < 0 ||
        number > 100
    ) {
        return "No data";
    }

    return number.toFixed(1) + "%";
}


function formatCurrency(value, decimals = 2) {

    const number = getNumericValue(value);

    if (
        number === null ||
        number < 0
    ) {
        return "No data";
    }

    return new Intl.NumberFormat("en-US", {

        style: "currency",
        currency: "USD",

        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals

    }).format(number);
}


// ==========================================
// 9. NEW: INCOME LOOKUP FUNCTIONS
// ==========================================

// Match income using ISO3 country codes.
//
// Use the latest available observation
// on or before the selected year.
//
// Maximum fallback: 5 years.
//
// The actual income observation year
// will always be displayed.

function getIncomeForCountry(iso3, year) {

    if (
        !iso3 ||
        !Number.isFinite(Number(year))
    ) {
        return null;
    }

    const targetYear = Number(year);

    const matches = incomeData

        .filter(row =>

            row.iso3 === iso3 &&

            row.year <= targetYear &&

            row.year >= targetYear - 5 &&

            row.dailyIncome !== null &&

            Number.isFinite(row.dailyIncome)

        )

        .sort((a, b) => b.year - a.year);

    return matches.length > 0
        ? matches[0]
        : null;
}


// Format income in 2021 international dollars
function formatIncome(value) {

    const number = getNumericValue(value);

    if (
        number === null ||
        number < 0
    ) {
        return "No data";
    }

    return number.toFixed(2) + " intl$/day";
}


// Build the income portion of a tooltip
function getIncomeTooltip(iso3, year) {

    const income =
        getIncomeForCountry(iso3, year);

    if (!income) {

        return (
            "Avg. income/consumption: No data<br>" +
            "Income data year: Unavailable"
        );
    }

    return (
        "Avg. income/consumption: " +
        formatIncome(income.dailyIncome) +
        "<br>" +
        "Income data year: " +
        income.year
    );
}


// ==========================================
// 10. YEAR DATA FUNCTIONS
// ==========================================

function getYearData() {

    const indicator =
        document.getElementById("indicator-select").value;

    const indicatorConfig =
        indicators[indicator];

    if (!indicatorConfig) {
        return [];
    }

    const sourceData =
        getIndicatorSourceData(indicatorConfig);

    return sourceData.filter(row =>
        row.year === selectedYear
    );
}


function findCountry(
    iso3,
    sourceData = getYearData()
) {

    return sourceData.find(row =>

        row.iso3 === iso3 &&

        row.year === selectedYear
    );
}


// ==========================================
// 11. SELECT COUNTRY
// ==========================================

function selectCountry(iso3) {

    selectedCountry = iso3;

    document.getElementById("country-select")
        .value = iso3;

    updateSelectedCountry();
}


// ==========================================
// 12. UPDATE SELECTED COUNTRY
// ==========================================

function updateSelectedCountry() {

    if (!selectedCountry) {

        clearCountryStats();

        return;
    }

    const projectCountry =
        findCountry(
            selectedCountry,
            menstrualData
        );

    const worldBankCountry =
        findCountry(
            selectedCountry,
            worldBankData
        );

    const periodPadCountry =
        findCountry(
            selectedCountry,
            periodPadData
        );

    const incomeCountry =
        getIncomeForCountry(
            selectedCountry,
            selectedYear
        );

    if (
        !projectCountry &&
        !worldBankCountry &&
        !periodPadCountry &&
        !incomeCountry
    ) {

        showMissingCountryData();

        return;
    }

    updateCountryStats(
        projectCountry,
        worldBankCountry,
        periodPadCountry
    );
}


// ==========================================
// 13. UPDATE COUNTRY STATISTICS
// ==========================================

function updateCountryStats(
    projectCountry,
    worldBankCountry,
    periodPadCountry
) {

    document.getElementById(
        "selected-country-name"
    ).textContent =

        projectCountry?.country ||

        worldBankCountry?.country ||

        periodPadCountry?.country ||

        document.getElementById(
            "country-select"
        ).selectedOptions[0]?.textContent ||

        "Selected country";


    document.getElementById(
        "data-year"
    ).textContent =
        `Selected data year: ${selectedYear}`;


    // UNICEF data

    setText(
        "materials-value",
        formatPercentage(
            projectCountry?.materials_total
        )
    );

    setText(
        "private-value",
        formatPercentage(
            projectCountry?.private_total
        )
    );

    setText(
        "participation-value",
        formatPercentage(
            projectCountry?.participation_total
        )
    );


    // World Bank menstrual material use

    setText(
        "world-bank-materials-value",
        formatPercentage(
            worldBankCountry?.value
        )
    );


    // Period pad prices

    setText(
        "pad-price-value",
        formatCurrency(
            periodPadCountry?.pricePerPad,
            3
        )
    );

    setText(
        "pad-lifetime-cost-value",
        formatCurrency(
            periodPadCountry?.lifetimeCost,
            0
        )
    );


    // Optional income card support.
    // This will only display if these IDs
    // are later added to index.html.

    const income =
        getIncomeForCountry(
            selectedCountry,
            selectedYear
        );

    setText(
        "income-value",
        income
            ? formatIncome(income.dailyIncome)
            : "No data"
    );

    setText(
        "income-year",
        income
            ? `Income data year: ${income.year}`
            : "Income data year: Unavailable"
    );
}


// ==========================================
// 14. SAFE TEXT UPDATE
// ==========================================

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}


// ==========================================
// 15. CLEAR COUNTRY STATISTICS
// ==========================================

function clearCountryStats() {

    setText(
        "selected-country-name",
        "Select a country to explore its data"
    );

    setText(
        "data-year",
        selectedYear !== null
            ? `Selected year: ${selectedYear}`
            : ""
    );

    [
        "materials-value",
        "private-value",
        "participation-value",
        "world-bank-materials-value",
        "pad-price-value",
        "pad-lifetime-cost-value",
        "income-value"
    ].forEach(id => {

        setText(id, "--");
    });

    setText("income-year", "");
}


// ==========================================
// 16. HANDLE MISSING COUNTRY DATA
// ==========================================

function showMissingCountryData() {

    const countrySelect =
        document.getElementById("country-select");

    const countryName =
        countrySelect.selectedOptions[0]?.textContent ||
        "Selected country";

    setText(
        "selected-country-name",
        countryName
    );

    setText(
        "data-year",
        `No matching menstrual health or pad data for ${selectedYear}`
    );

    [
        "materials-value",
        "private-value",
        "participation-value",
        "world-bank-materials-value",
        "pad-price-value",
        "pad-lifetime-cost-value",
        "income-value"
    ].forEach(id => {

        setText(id, "No data");
    });

    setText(
        "income-year",
        "Income data year: Unavailable"
    );
}


// ==========================================
// 17. INTERACTIVE WORLD MAP
// ==========================================

function updateMap() {

    const indicator =
        document.getElementById(
            "indicator-select"
        ).value;

    const indicatorConfig =
        indicators[indicator];

    if (
        !indicatorConfig ||
        selectedYear === null
    ) {
        return;
    }


    // ----------------------------------
    // Filter data for selected year
    // ----------------------------------

    const yearData = getYearData();

    const validCountries = yearData.filter(row =>
        isValidIndicatorRow(
            row,
            indicatorConfig
        )
    );


    // ----------------------------------
    // Update labels
    // ----------------------------------

    updateMapLabels(
        indicatorConfig.label,
        yearData.length,
        validCountries.length
    );


    // ----------------------------------
    // Create tooltip content
    // ----------------------------------

    const isPadMap =
        indicatorConfig.dataSource === "periodPads";


    const tooltipData = validCountries.map(row => {

        if (isPadMap) {

            const price =
                formatCurrency(row.pricePerPad, 3);

            const lifetime =
                formatCurrency(row.lifetimeCost, 0);

            const incomeTooltip =
                getIncomeTooltip(
                    row.iso3,
                    row.year
                );

            return (
                "<b>" + row.country + "</b><br>" +
                "Cheapest pad: " + price + "<br>" +
                "Estimated lifetime cost: " +
                lifetime + "<br>" +
                "Pad data year: " + row.year + "<br>" +
                incomeTooltip
            );
        }

        const value =
            getNumericValue(
                row[indicatorConfig.field]
            );

        return (
            "<b>" + row.country + "</b><br>" +
            indicatorConfig.label +
            ": " +
            value.toFixed(1) +
            "%<br>" +
            "Data year: " +
            row.year
        );
    });


    // ----------------------------------
    // Plotly choropleth
    // ----------------------------------

    const mapData = [{

        type: "choropleth",

        locationmode: "ISO-3",

        locations: validCountries.map(
            row => row.iso3
        ),

        z: validCountries.map(
            row => getNumericValue(
                row[indicatorConfig.field]
            )
        ),

        text: validCountries.map(
            row => row.country
        ),

        // Custom tooltip text
        customdata: tooltipData,

        zmin: 0,

        zmax: indicatorConfig.maxValue,

        colorscale: [
            [0.00, "#f6e4ef"],
            [0.25, "#e7b6d0"],
            [0.50, "#cb84af"],
            [0.75, "#a65889"],
            [1.00, "#6e305c"]
        ],

        colorbar: {

            title: {
                text: indicatorConfig.currency
                    ? "USD"
                    : "%"
            },

            tickprefix:
                indicatorConfig.currency ? "$" : "",

            ticksuffix:
                indicatorConfig.currency ? "" : "%",

            thickness: 15,

            len: 0.75
        },

        marker: {

            line: {
                color: "#ffffff",
                width: 0.4
            }
        },

        hovertemplate:
            "%{customdata}<extra></extra>"
    }];


    // ----------------------------------
    // Map layout
    // ----------------------------------

    const layout = {

        title: {

            text:
                `${indicatorConfig.label} — ${selectedYear}`,

            font: {
                size: 18,
                color: "#653052"
            },

            x: 0.5
        },

        geo: {

            scope: "world",

            projection: {
                type: "natural earth"
            },

            showframe: false,

            showcoastlines: true,
            coastlinecolor: "#e5dce5",

            showcountries: true,
            countrycolor: "#ffffff",

            showland: true,
            landcolor: "#eeeeee",

            showocean: true,
            oceancolor: "#f8f5fa"
        },

        paper_bgcolor: "#fdfbfd",

        plot_bgcolor: "#fdfbfd",

        margin: {
            l: 10,
            r: 10,
            t: 65,
            b: 25
        },

        height: 500
    };


    const plotConfig = {

        responsive: true,

        displaylogo: false,

        displayModeBar: true
    };


    // ----------------------------------
    // Render map
    // ----------------------------------

    Plotly.react(
        "world-map",
        mapData,
        layout,
        plotConfig
    )

    .then(() => {

        const mapElement =
            document.getElementById("world-map");

        // Remove old click listener
        mapElement.removeAllListeners(
            "plotly_click"
        );

        // Select country when clicked
        mapElement.on(
            "plotly_click",
            event => {

                const point =
                    event.points[0];

                if (
                    point &&
                    point.location
                ) {

                    selectCountry(
                        point.location
                    );
                }
            }
        );
    })

    .catch(error => {

        console.error(
            "Map rendering error:",
            error
        );

        showError(
            "Unable to render the world map."
        );
    });
}


// ==========================================
// 18. UPDATE MAP LABELS
// ==========================================

function updateMapLabels(
    indicatorLabel,
    totalCountries,
    validCountries
) {

    const indicator =
        document.getElementById(
            "indicator-select"
        ).value;

    const indicatorConfig =
        indicators[indicator];

    const sourceLabel = {

        worldBank: "World Bank",

        periodPads:
            "Healthnews 2024 report (IBMNC)",

        project:
            "UNICEF/WHO JMP"

    }[indicatorConfig.dataSource];


    setText(
        "map-year-label",
        `Displaying ${selectedYear} data from ${sourceLabel}`
    );

    setText(
        "map-coverage",

        `${validCountries} of ${totalCountries} ` +
        `countries/territories with records for ` +
        `${selectedYear} have available ` +
        `${indicatorLabel.toLowerCase()} data.`
    );
}


// ==========================================
// 19. ERROR HANDLING
// ==========================================

function showError(message) {

    const mapElement =
        document.getElementById("world-map");

    mapElement.textContent = "";

    const errorMessage =
        document.createElement("p");

    errorMessage.textContent = message;

    errorMessage.style.color = "#a12350";

    errorMessage.style.padding = "30px";

    errorMessage.style.textAlign = "center";

    mapElement.appendChild(errorMessage);
}
