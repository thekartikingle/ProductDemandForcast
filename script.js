// CSV paths
const dailyCSV = "data/actual.csv";
const monthlyCSV = "data/cocola_monthly_sales.csv";
const forecastCSV = "data/forecast.csv";

// Function to download CSV
function downloadCSV(file) {
  window.open(file, "_blank");
}

// Daily Trend
d3.csv(dailyCSV).then(data => {
  const x = data.map(d => new Date(d.Order_Date));
  const y = data.map(d => +d.Quantity);

  Plotly.newPlot("quantityChart", [{
    x, y, mode: "lines+markers", name: "Daily Quantity Sold"
  }], {
    title: "Daily Quantity Sold Trend",
    xaxis: { title: "Date" },
    yaxis: { title: "Quantity Sold" }
  });
});

// Monthly Trend
d3.csv(monthlyCSV).then(data => {
  const x = data.map(d => d.Order_Date);
  const y = data.map(d => +d.Quantity);

  Plotly.newPlot("qualityChart", [{
    x, y, type: "bar", name: "Monthly Quantity Sold", marker: { color: "orange" }
  }], {
    title: "Monthly Quantity Sold",
    xaxis: { title: "Month" },
    yaxis: { title: "Quantity Sold" }
  });
});

// Forecast
d3.csv(forecastCSV).then(data => {
  const lastDate = new Date(data[data.length-13].ds);
  const forecastData = data.filter(d => new Date(d.ds) > lastDate);

  const x = forecastData.map(d => d.ds);
  const y = forecastData.map(d => +d.yhat);

  Plotly.newPlot("forecastChart", [{
    x, y, type: "bar", name: "Forecasted Sales", marker: { color: "green" }
  }], {
    title: "Forecasted Sales Next 12 Months",
    xaxis: { title: "Month" },
    yaxis: { title: "Predicted Quantity Sold" }
  });
});
