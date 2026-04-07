document.addEventListener('DOMContentLoaded', () => {
    // 1. Chart.js Theme Configuration
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#94a3b8' : '#64748b';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';

    Chart.defaults.color = textColor;
    Chart.defaults.scale.grid.color = gridColor;
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";

    // 1. Initialize Chart.js if on Overview or Analytics
    const overviewChartCtx = document.getElementById('overview-chart');
    if (overviewChartCtx) {
        new Chart(overviewChartCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Platform Revenue ($)',
                    data: [12000, 19000, 15000, 25000, 22000, 30000, 35000],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointRadius: 4,
                    pointBackgroundColor: '#6366f1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: gridColor,
                            drawBorder: false
                        }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // Analytics Page Charts
    const analyticsChart1 = document.getElementById('analytics-chart-1');
    if (analyticsChart1) {
        new Chart(analyticsChart1, {
            type: 'bar',
            data: {
                labels: ['US', 'UK', 'CA', 'DE', 'FR', 'JP'],
                datasets: [{
                    label: 'Active Users',
                    data: [1200, 900, 400, 600, 300, 500],
                    backgroundColor: '#6366f1',
                    borderRadius: 8
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    const analyticsChart2 = document.getElementById('analytics-chart-2');
    if (analyticsChart2) {
        new Chart(analyticsChart2, {
            type: 'doughnut',
            data: {
                labels: ['Mobile', 'Desktop', 'Tablet'],
                datasets: [{
                    data: [45, 40, 15],
                    backgroundColor: ['#6366f1', '#10b981', '#f59e0b']
                }]
            },
            options: { responsive: true, cutout: '70%' }
        });
    }



    // Refresh notifications badge
    const notifyBtn = document.querySelector('[data-lucide="bell"]').parentElement;
    if (notifyBtn) {
        notifyBtn.style.position = 'relative';
        const badge = document.createElement('span');
        badge.style.cssText = 'position: absolute; top: 0; right: 0; width: 8px; height: 8px; background: #ef4444; border-radius: 50%; border: 2px solid var(--bg-card);';
        notifyBtn.appendChild(badge);
    }
});
