// Color palette for the charts
const chartColors = {
    blue: 'rgba(59, 130, 246, 0.7)',
    red: 'rgba(239, 68, 68, 0.7)',
    orange: 'rgba(249, 115, 22, 0.7)',
    green: 'rgba(34, 197, 94, 0.7)',
    purple: 'rgba(139, 92, 246, 0.7)',
};

// Hover color palette for the charts
const chartHoverColors = {
    blue: 'rgba(59, 130, 246, 1)',
    red: 'rgba(239, 68, 68, 1)',
    orange: 'rgba(249, 115, 22, 1)',
    green: 'rgba(34, 197, 94, 1)',
    purple: 'rgba(139, 92, 246, 1)',
};

// --- Chart Configurations ---

// Chart 1: Confidence
new Chart(document.getElementById('confidenceChart'), {
    type: 'pie',
    data: {
        labels: ['Very confident', 'Somewhat confident', 'Not confident'],
        datasets: [{
            data: [20, 65, 15],
            backgroundColor: [chartColors.blue, chartColors.red, chartColors.orange],
            hoverBackgroundColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.orange],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 2: Understanding
new Chart(document.getElementById('understandingChart'), {
    type: 'pie',
    data: {
        labels: ['I understand only familiar words and simple phrases', 'I understand main ideas and some details in familiar topics', 'I understand detailed information and can infer meaning in complex texts'],
        datasets: [{
            data: [40, 50, 10],
             backgroundColor: [chartColors.blue, chartColors.red, chartColors.orange],
            hoverBackgroundColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.orange],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 3: Strategies
new Chart(document.getElementById('strategiesChart'), {
    type: 'pie',
    data: {
        labels: ['Often', 'Sometimes', 'Rarely'],
        datasets: [{
            data: [20, 60, 20],
            backgroundColor: [chartColors.blue, chartColors.red, chartColors.orange],
            hoverBackgroundColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.orange],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 4: Accuracy
new Chart(document.getElementById('accuracyChart'), {
    type: 'pie',
    data: {
        labels: ['I can use memorized structures and basic words', 'I can combine sentences with some accuracy', 'I can use paragraphs and a wide range of vocabulary accurately'],
        datasets: [{
            data: [70, 10, 20],
            backgroundColor: [chartColors.blue, chartColors.red, chartColors.orange],
            hoverBackgroundColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.orange],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 5: Strongest Skill
new Chart(document.getElementById('strongestSkillChart'), {
    type: 'pie',
    data: {
        labels: ['Interpersonal (conversation, discussion)', 'Interpretive (listening/reading comprehension)', 'Presentational (speaking or writing to inform or describe)'],
        datasets: [{
            data: [30, 40, 30],
            backgroundColor: [chartColors.blue, chartColors.red, chartColors.orange],
            hoverBackgroundColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.orange],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 6: Functions
new Chart(document.getElementById('functionsChart'), {
    type: 'bar',
    data: {
        labels: ['1', '2', '3', '4', '5'],
        datasets: [{
            label: 'Number of respondents',
            data: [1, 3, 10, 5, 1],
            backgroundColor: chartColors.red,
            borderColor: chartHoverColors.red,
            borderWidth: 1,
            borderRadius: 5
        }]
    },
    options: {
        scales: { y: { beginAtZero: true } },
        plugins: { legend: { display: false } },
        responsive: true
    }
});

// Chart 7: Comfort Zone
new Chart(document.getElementById('comfortZoneChart'), {
    type: 'pie',
    data: {
        labels: ['Only in classroom activities', 'In classroom and social interactions', 'In various familiar and new situations'],
        datasets: [{
            data: [25, 45, 30],
            backgroundColor: [chartColors.blue, chartColors.red, chartColors.orange],
            hoverBackgroundColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.orange],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 8: Production
new Chart(document.getElementById('productionChart'), {
    type: 'pie',
    data: {
        labels: ['I can use words and short phrases', 'I can produce complete sentences and connect ideas', 'I can use organized paragraphs with details and transitions'],
        datasets: [{
            data: [50, 25, 25],
            backgroundColor: [chartColors.blue, chartColors.red, chartColors.orange],
            hoverBackgroundColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.orange],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 9: Self-Correction
new Chart(document.getElementById('selfCorrectionChart'), {
    type: 'pie',
    data: {
        labels: ['Always', 'Sometimes', 'Rarely'],
        datasets: [{
            data: [35, 50, 15],
            backgroundColor: [chartColors.blue, chartColors.red, chartColors.orange],
            hoverBackgroundColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.orange],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 10: Vocab Context
new Chart(document.getElementById('vocabContextChart'), {
    type: 'bar',
    data: {
        labels: ['1', '2', '3', '4', '5'],
        datasets: [{
            label: 'Number of respondents',
            data: [0, 4, 8, 6, 2],
            backgroundColor: chartColors.red,
            borderColor: chartHoverColors.red,
            borderWidth: 1,
            borderRadius: 5
        }]
    },
    options: {
        scales: { y: { beginAtZero: true } },
        plugins: { legend: { display: false } },
        responsive: true
    }
});

// Chart 11: Cultural Awareness
new Chart(document.getElementById('culturalAwarenessChart'), {
    type: 'pie',
    data: {
        labels: ['I rarely think about cultural differences', 'I sometimes adjust my language or behavior based on culture', 'I usually adapt my communication according to cultural norms'],
        datasets: [{
            data: [15, 60, 25],
            backgroundColor: [chartColors.orange, chartColors.red, chartColors.blue],
             hoverBackgroundColor: [chartHoverColors.orange, chartHoverColors.red, chartHoverColors.blue],
            borderColor: '#ffffff',
            borderWidth: 2
        }]
    },
     options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom'
            },
            datalabels: {
                formatter: (value, ctx) => {
                    const datapoints = ctx.chart.data.datasets[0].data;
                    const total = datapoints.reduce((total, datapoint) => total + datapoint, 0);
                    const percentage = value / total * 100;
                    return percentage.toFixed(0) + "%";
                },
                color: '#fff',
                font: {
                    weight: 'bold',
                    size: 16
                }
            }
        }
    }
});

// Chart 12: Development Strategies
new Chart(document.getElementById('developmentStrategiesChart'), {
    type: 'bar',
    data: {
        labels: ['Using apps or online resources', 'Speaking with peers or native speakers', 'Watching/listening to authentic media', 'Keeping a language journal or doing self-correction'],
        datasets: [{
            label: 'Number of selections',
            data: [12, 12, 14, 11],
            backgroundColor: [chartColors.blue, chartColors.red, chartColors.green, chartColors.purple],
            borderColor: [chartHoverColors.blue, chartHoverColors.red, chartHoverColors.green, chartHoverColors.purple],
            borderWidth: 1,
            borderRadius: 5
        }]
    },
    options: {
        indexAxis: 'y', // Makes it a horizontal bar chart
        scales: { x: { beginAtZero: true } },
        plugins: { legend: { display: false } },
        responsive: true
    }
});
