// Chart
const ctx = document.getElementById('myChart');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [
            {
                label: 'Income',
                data: [300, 500, 400, 700, 900],
                borderColor: '#22c55e',
                tension: 0.4
            },
            {
                label: 'Expense',
                data: [200, 300, 350, 500, 600],
                borderColor: '#f59e0b',
                tension: 0.4
            }
        ]
    }
});

// Dark Mode Toggle
const toggleBtn = document.getElementById("toggleTheme");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});