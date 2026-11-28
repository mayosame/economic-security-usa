document.addEventListener('DOMContentLoaded', () => {
    // Мобільне меню навігації
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // Ініціалізація графіків лише на сторінці аналітики
    const macroCtx = document.getElementById('macroChart');
    if (!macroCtx || typeof Chart === 'undefined') return;

    const years = ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'];

    // 1. Інфляція та безробіття
    new Chart(macroCtx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Інфляція (ІСЦ), %',
                    data: [0.12, 1.26, 2.13, 2.44, 1.81, 1.23, 4.70, 8.00, 4.12, 2.95],
                    borderColor: '#1e3a8a',
                    backgroundColor: 'rgba(30, 58, 138, 0.1)',
                    borderWidth: 2.5,
                    tension: 0.3,
                    fill: true
                },
                {
                    label: 'Безробіття, %',
                    data: [5.28, 4.87, 4.36, 3.90, 3.67, 8.06, 5.35, 3.65, 3.64, 4.02],
                    borderColor: '#0284c7',
                    backgroundColor: 'transparent',
                    borderWidth: 2.5,
                    borderDash: [5, 4],
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: '%' }
                }
            }
        }
    });

    // 2. Державний борг США (% ВВП)
    const debtCtx = document.getElementById('debtChart');
    new Chart(debtCtx, {
        type: 'bar',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Державний борг, % ВВП',
                    data: [96.14, 98.12, 97.21, 98.63, 100.23, 124.51, 118.28, 112.72, 114.74, 115.79],
                    backgroundColor: '#3b82f6',
                    borderRadius: 4
                },
                {
                    label: 'Критичний поріг (60% ВВП)',
                    data: [60, 60, 60, 60, 60, 60, 60, 60, 60, 60],
                    type: 'line',
                    borderColor: '#dc2626',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 140,
                    title: { display: true, text: '% ВВП' }
                }
            }
        }
    });

    // 3. Енергетична безпека
    const energyCtx = document.getElementById('energyChart');
    new Chart(energyCtx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Власне забезпечення енергією, %',
                    data: [75.85, 75.99, 77.85, 79.77, 82.55, 83.68, 82.90, 82.98, 82.76, 82.96],
                    borderColor: '#15803d',
                    backgroundColor: 'rgba(21, 128, 61, 0.1)',
                    borderWidth: 2.5,
                    yAxisID: 'y',
                    tension: 0.3,
                    fill: true
                },
                {
                    label: 'Енергоємність ВВП, мДж/дол.',
                    data: [5.62, 5.48, 5.34, 5.39, 5.23, 5.01, 5.11, 5.02, 4.88, 4.79],
                    borderColor: '#d97706',
                    borderWidth: 2.5,
                    yAxisID: 'y1',
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            },
            scales: {
                y: {
                    type: 'linear',
                    position: 'left',
                    min: 70,
                    max: 90,
                    title: { display: true, text: 'Самозабезпеченість, %' }
                },
                y1: {
                    type: 'linear',
                    position: 'right',
                    min: 4.0,
                    max: 6.0,
                    grid: { drawOnChartArea: false },
                    title: { display: true, text: 'мДж / дол. США' }
                }
            }
        }
    });

    // 4. R&D та валові заощадження
    const investCtx = document.getElementById('investChart');
    new Chart(investCtx, {
        type: 'line',
        data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
                {
                    label: 'Валові заощадження, % ВНД',
                    data: [19.36, 18.38, 18.76, 19.02, 19.29, 18.28, 17.61, 18.17, 17.25],
                    borderColor: '#4f46e5',
                    borderWidth: 2.5,
                    yAxisID: 'y',
                    tension: 0.3
                },
                {
                    label: 'Витрати на R&D, % ВВП',
                    data: [2.77, 2.84, 2.88, 2.99, 3.14, 3.42, 3.47, 3.49, 3.45],
                    borderColor: '#0d9488',
                    borderWidth: 2.5,
                    yAxisID: 'y1',
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            },
            scales: {
                y: {
                    type: 'linear',
                    position: 'left',
                    min: 15,
                    max: 21,
                    title: { display: true, text: 'Заощадження, % ВНД' }
                },
                y1: {
                    type: 'linear',
                    position: 'right',
                    min: 2.5,
                    max: 3.8,
                    grid: { drawOnChartArea: false },
                    title: { display: true, text: 'R&D, % ВВП' }
                }
            }
        }
    });
});
