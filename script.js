const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

const indicators = [
    {
        id: 'yield',
        title: 'Урожайність зернових культур (ц/га)',
        category: 'warning',
        badgeText: 'Незадовільний рівень',
        badgeClass: 'badge-warn',
        threshold: '[25; 35)',
        average: '34,89 ц/га',
        trendLabel: 'Зростання (R² = 0,89)',
        color: '#d97706',
        values: [24.38, 29.93, 29.56, 32.28, 33.01, 33.79, 35.16, 43.78, 44.77, 42.26],
        trendValues: [18.35, 20.44, 22.53, 24.62, 26.71, 28.80, 30.89, 32.98, 35.07, 37.16],
        note: 'Попри середній незадовільний рівень за десятиліття, з 2021 року показник упевнено перетнув межу 35 ц/га, демонструючи стійку модернізацію аграрного сектору.'
    },
    {
        id: 'life_female',
        title: 'Очікувана тривалість життя жінок (років)',
        category: 'optimal',
        badgeText: 'Оптимальний рівень',
        badgeClass: 'badge-ok',
        threshold: '[78; ∞)',
        average: '81,40 років',
        trendLabel: 'Зростання (R² = 0,30)',
        color: '#059669',
        values: [81, 81, 81, 81, 82, 80, 80, 82, 83, 83],
        trendValues: [80.91, 81.10, 81.30, 81.49, 81.69, 81.88, 82.07, 82.27, 82.46, 82.66],
        note: 'Показник стабільно утримується в оптимальному діапазоні. Короткочасне зниження у 2020–2021 рр. через пандемію повністю компенсовано зростанням до 83 років у 2023–2024 рр.'
    },
    {
        id: 'life_male',
        title: 'Очікувана тривалість життя чоловіків (років)',
        category: 'optimal',
        badgeText: 'Задовільний рівень',
        badgeClass: 'badge-info',
        threshold: '[75; 78)',
        average: '75,30 років',
        trendLabel: 'Зростання (R² = 0,21)',
        color: '#2563eb',
        values: [75, 75, 75, 75, 76, 74, 73, 76, 77, 77],
        trendValues: [74.82, 75.01, 75.20, 75.38, 75.57, 75.76, 75.95, 76.14, 76.32, 76.51],
        note: 'Після просідання у 2020–2021 рр. (до 73 років) тривалість життя чоловіків відновилася до 77 років, наблизившись до верхньої межі задовільного інтервалу.'
    },
    {
        id: 'infant_female',
        title: 'Смертність немовлят — дівчатка (на 1000 живонародж.)',
        category: 'critical',
        badgeText: 'Абсолютна небезпека',
        badgeClass: 'badge-danger',
        threshold: '(11; 1000]',
        average: '11,50 ‰',
        trendLabel: 'Спадання / позитивний (R² = 0,76)',
        color: '#dc2626',
        values: [12, 12, 12, 12, 12, 11, 11, 11, 11, 11],
        trendValues: [10.72, 10.57, 10.42, 10.26, 10.11, 9.96, 9.81, 9.66, 9.50, 9.35],
        note: 'Показник перебуває на межі виходу із зони абсолютної небезпеки: починаючи з 2020 року смертність стабілізувалася на рівні 11‰, що свідчить про позитивний тренд.'
    },
    {
        id: 'infant_male',
        title: 'Смертність немовлят — хлопчики (на 1000 живонародж.)',
        category: 'critical',
        badgeText: 'Абсолютна небезпека',
        badgeClass: 'badge-danger',
        threshold: '(11; 1000]',
        average: '13,70 ‰',
        trendLabel: 'Спадання / позитивний (R² = 0,84)',
        color: '#b91c1c',
        values: [15, 15, 14, 14, 14, 13, 13, 13, 13, 13],
        trendValues: [16.28, 16.03, 15.78, 15.54, 15.29, 15.04, 14.79, 14.54, 14.30, 14.05],
        note: 'Зафіксовано послідовне зниження з 15‰ до 13‰, однак індикатор усе ще перевищує безпечний поріг, потребуючи посилення неонатальної медицини в сільських регіонах.'
    },
    {
        id: 'trade_cover',
        title: 'Коефіцієнт покриття імпорту експортом (разів)',
        category: 'optimal',
        badgeText: 'Оптимальний рівень',
        badgeClass: 'badge-ok',
        threshold: '[1; 1,2]',
        average: '1,03 рази',
        trendLabel: 'Зростання (R² = 0,73)',
        color: '#059669',
        values: [0.963, 0.979, 0.974, 0.967, 1.000, 1.118, 1.080, 1.057, 1.068, 1.128],
        trendValues: [0.972, 0.990, 1.008, 1.026, 1.044, 1.062, 1.080, 1.098, 1.116, 1.134],
        note: 'З 2020 року Панама підтримує профіцит зовнішньоторговельного балансу товарів і послуг (коефіцієнт > 1), що зміцнює валютно-фінансову стабільність.'
    },
    {
        id: 'rnd',
        title: 'Витрати на дослідження та розробки (% від ВВП)',
        category: 'critical',
        badgeText: 'Абсолютна небезпека',
        badgeClass: 'badge-danger',
        threshold: '(0; 0,5)',
        average: '0,16 %',
        trendLabel: 'Зростання (R² = 0,52)',
        color: '#dc2626',
        values: [0.104, 0.128, 0.131, 0.134, 0.136, 0.232, 0.177, 0.183, 0.158, 0.197],
        trendValues: [0.100, 0.109, 0.118, 0.128, 0.137, 0.146, 0.155, 0.165, 0.174, 0.183],
        note: 'Попри майже дворазове зростання частки витрат на R&D з 2015 року, фінансування науки залишається критично низьким і не досягає навіть половини порогового мінімуму (0,5%).'
    },
    {
        id: 'inequality',
        title: 'Співвідношення доходів 10% найбагатших і 10% найбідніших',
        category: 'critical',
        badgeText: 'Абсолютна небезпека',
        badgeClass: 'badge-danger',
        threshold: '(7; ∞)',
        average: '32,69 разів',
        trendLabel: 'Спадання / позитивний (R² = 0,60)',
        color: '#b91c1c',
        values: [35.45, 34.36, 34.27, 30.92, 31.67, null, 32.75, null, 30.75, 31.33],
        trendValues: [34.61, 34.18, 33.76, 33.33, 32.91, 32.48, 32.05, 31.63, 31.20, 30.78],
        note: 'Соціальна нерівність залишається однією з найгостріших структурних проблем Панами: децильний розрив у понад 4,5 раза перевищує безпечний поріг, хоча тренд поступово знижується.'
    },
    {
        id: 'debt',
        title: 'Загальний борг центрального уряду (% від ВВП)',
        category: 'warning',
        badgeText: 'Небезпечний рівень',
        badgeClass: 'badge-warn',
        threshold: '(40; 50]',
        average: '47,00 %',
        trendLabel: 'Зростання / негативний (R² = 0,74)',
        color: '#d97706',
        values: [34.1, 34.0, 34.3, 36.3, 42.5, 58.0, 62.4, 56.2, 54.4, 57.8],
        trendValues: [38.1, 41.4, 44.8, 48.1, 51.5, 54.8, 58.1, 61.5, 64.8, 68.2],
        note: 'Єдиний показник із вираженим негативним трендом: після 2020 року боргове навантаження стабільно перевищує 50% ВВП, виходячи за межі фіскальної безпеки.'
    }
];

const chartsContainer = document.getElementById('chartsContainer');
const filterButtons = document.querySelectorAll('.filter-btn');
let chartInstances = [];

function calculateLinearRegression(data) {
    const validPoints = data
        .map((y, idx) => ({ x: idx, y }))
        .filter(pt => pt.y !== null && pt.y !== undefined);

    const n = validPoints.length;
    const sumX = validPoints.reduce((acc, pt) => acc + pt.x, 0);
    const sumY = validPoints.reduce((acc, pt) => acc + pt.y, 0);
    const sumXY = validPoints.reduce((acc, pt) => acc + pt.x * pt.y, 0);
    const sumXX = validPoints.reduce((acc, pt) => acc + pt.x * pt.x, 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    return data.map((_, idx) => Number((slope * idx + intercept).toFixed(3)));
}

function renderCharts(filter = 'all') {
    chartInstances.forEach(chart => chart.destroy());
    chartInstances = [];
    chartsContainer.innerHTML = '';

    const filtered = filter === 'all'
        ? indicators
        : indicators.filter(item => item.category === filter);

    filtered.forEach(item => {
        const card = document.createElement('article');
        card.className = 'chart-card';

        card.innerHTML = `
            <div class="chart-card-header">
                <h3>${item.title}</h3>
                <span class="badge ${item.badgeClass}">${item.badgeText}</span>
            </div>
            <div class="chart-meta">
                <span><strong>Середнє:</strong> ${item.average}</span>
                <span><strong>Поріг:</strong> ${item.threshold}</span>
                <span><strong>Тренд:</strong> ${item.trendLabel}</span>
            </div>
            <div class="chart-canvas-wrap">
                <canvas id="chart-${item.id}"></canvas>
            </div>
            <p class="chart-note">${item.note}</p>
        `;

        chartsContainer.appendChild(card);

        const ctx = document.getElementById(`chart-${item.id}`).getContext('2d');
        const regressionLine = calculateLinearRegression(item.values);

        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: years,
                datasets: [
                    {
                        label: 'Фактичне значення',
                        data: item.values,
                        borderColor: item.color,
                        backgroundColor: item.color + '22',
                        borderWidth: 2.5,
                        pointRadius: 4.5,
                        pointHoverRadius: 6.5,
                        tension: 0.25,
                        spanGaps: true,
                        fill: true
                    },
                    {
                        label: 'Лінія тренду',
                        data: regressionLine,
                        borderColor: '#475569',
                        borderWidth: 1.8,
                        borderDash: [6, 6],
                        pointRadius: 0,
                        pointHoverRadius: 0,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            boxWidth: 14,
                            font: { size: 12 }
                        }
                    },
                    tooltip: {
                        backgroundColor: '#16324f',
                        padding: 10,
                        cornerRadius: 6
                    }
                },
                scales: {
                    x: {
                        grid: { display: false }
                    },
                    y: {
                        grid: { color: '#e2e8f0' },
                        beginAtZero: false
                    }
                }
            }
        });

        chartInstances.push(chart);
    });
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCharts(btn.dataset.filter);
    });
});

renderCharts('all');
