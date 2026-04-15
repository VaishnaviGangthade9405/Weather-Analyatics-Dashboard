// Mock Data for Cities
const weatherData = {
    "Mumbai": {
        temp: [28, 29, 31, 30, 32, 31, 30],
        humidity: [65, 68, 70, 72, 69, 71, 75],
        conditions: [4, 2, 1], // Sunny, Cloudy, Rainy
        windData: [20, 30, 50], // Low, Med, High
        avgTemp: "31°C",
        humidityVal: "72%",
        windVal: "15 km/h",
        condition: "Partly Cloudy"
    },
    "Pune": {
        temp: [22, 24, 25, 23, 26, 25, 24],
        humidity: [45, 48, 50, 47, 49, 46, 44],
        conditions: [5, 1, 1],
        windData: [40, 40, 20],
        avgTemp: "24°C",
        humidityVal: "48%",
        windVal: "10 km/h",
        condition: "Sunny"
    },
    "Delhi": {
        temp: [35, 38, 40, 42, 41, 39, 37],
        humidity: [20, 18, 15, 22, 25, 20, 19],
        conditions: [6, 1, 0],
        windData: [10, 60, 30],
        avgTemp: "39°C",
        humidityVal: "19%",
        windVal: "22 km/h",
        condition: "Haze"
    },
    "Bangalore": {
        temp: [21, 23, 22, 20, 24, 22, 21],
        humidity: [55, 60, 58, 62, 59, 61, 63],
        conditions: [3, 2, 2],
        windData: [30, 40, 30],
        avgTemp: "22°C",
        humidityVal: "60%",
        windVal: "12 km/h",
        condition: "Cloudy"
    }
};

// State Management
let charts = {};
let currentCity = "Mumbai";

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    initClock();
    initCharts();
    initEventListeners();
    updateDashboardUI(currentCity);
});

// 1. Clock Logic
function initClock() {
    const timeEl = document.getElementById('currentTime');
    const dateEl = document.getElementById('currentDate');
    
    function updateTime() {
        const now = new Date();
        timeEl.textContent = now.toLocaleTimeString('en-US', { hour12: false });
        dateEl.textContent = now.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }
    
    setInterval(updateTime, 1000);
    updateTime();
}

// 2. Chart Initialization
function initCharts() {
    const ctxTemp = document.getElementById('tempChart').getContext('2d');
    const ctxHum = document.getElementById('humidityChart').getContext('2d');
    const ctxCond = document.getElementById('conditionChart').getContext('2d');
    const ctxWind = document.getElementById('windChart').getContext('2d');

    const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();

    // Line Chart - Temperature
    charts.temp = new Chart(ctxTemp, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Temperature (°C)',
                data: weatherData[currentCity].temp,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { display: false }, ticks: { color: '#94a3b8' } },
                x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
            }
        }
    });

    // Bar Chart - Humidity
    charts.humidity = new Chart(ctxHum, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Humidity (%)',
                data: weatherData[currentCity].humidity,
                backgroundColor: '#10b981',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { display: false }, ticks: { color: '#94a3b8' } },
                x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
            }
        }
    });

    // Pie Chart - Condition
    charts.condition = new Chart(ctxCond, {
        type: 'pie',
        data: {
            labels: ['Sunny', 'Cloudy', 'Rainy'],
            datasets: [{
                data: weatherData[currentCity].conditions,
                backgroundColor: ['#f59e0b', '#6366f1', '#3b82f6'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }
        }
    });

    // Doughnut Chart - Wind
    charts.wind = new Chart(ctxWind, {
        type: 'doughnut',
        data: {
            labels: ['Low', 'Moderate', 'High'],
            datasets: [{
                data: weatherData[currentCity].windData,
                backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                borderWidth: 0,
                cutout: '70%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }
        }
    });
}

// 3. UI Update Logic
function updateDashboardUI(city) {
    const data = weatherData[city];
    
    // Update Stats
    document.getElementById('avgTemp').textContent = data.avgTemp;
    document.getElementById('currentHumidity').textContent = data.humidityVal;
    document.getElementById('currentWind').textContent = data.windVal;
    document.getElementById('currentCondition').textContent = data.condition;

    // Update Charts
    charts.temp.data.datasets[0].data = data.temp;
    charts.temp.update();

    charts.humidity.data.datasets[0].data = data.humidity;
    charts.humidity.update();

    charts.condition.data.datasets[0].data = data.conditions;
    charts.condition.update();

    charts.wind.data.datasets[0].data = data.windData;
    charts.wind.update();
}

// 4. Event Listeners
function initEventListeners() {
    const citySelect = document.getElementById('citySelect');
    const refreshBtn = document.getElementById('refreshData');
    const themeBtn = document.getElementById('themeToggle');
    const loader = document.getElementById('loader');
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');

    // City Change
    citySelect.addEventListener('change', (e) => {
        showLoader();
        currentCity = e.target.value;
        setTimeout(() => {
            updateDashboardUI(currentCity);
            hideLoader();
        }, 800);
    });

    // Refresh Data
    refreshBtn.addEventListener('click', () => {
        showLoader();
        // Simulate minor data fluctuation
        const fluctuatedData = weatherData[currentCity].temp.map(t => t + (Math.random() > 0.5 ? 1 : -1));
        setTimeout(() => {
            charts.temp.data.datasets[0].data = fluctuatedData;
            charts.temp.update();
            hideLoader();
        }, 1000);
    });

    // Theme Toggle
    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        
        // Update icons
        document.querySelector('.dark-icon').classList.toggle('hidden');
        document.querySelector('.light-icon').classList.toggle('hidden');

        // Update Charts for theme colors (optional but better)
        updateChartThemes();
    });

    // Mobile Menu
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    function showLoader() { loader.classList.remove('hidden'); }
    function hideLoader() { loader.classList.add('hidden'); }
}

function updateChartThemes() {
    // Redraw charts if needed for text color changes
    Object.values(charts).forEach(chart => chart.update());
}
