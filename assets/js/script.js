// barChart 
  const ctx = document.getElementById('weeklyStackedBar').getContext('2d');

    const weeklyChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri','Sat','Sun'],
        datasets: [
          {
            label: 'Design',
            data: [20 , 25, 15, 30,30, 40, 10],
            backgroundColor: '#ff7a49',
             maxBarThickness: 10
          },
          {
            label: 'Development',
            data: [20, 30, 30, 40,20, 30, 30],
            backgroundColor: '#f9c410',
             maxBarThickness: 10

          },
          {
            label: 'Testing',
            data: [30, 35, 25, 30,30, 20, 50],
            backgroundColor: '#6c04f6',
             maxBarThickness: 10

          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: { mode: 'index', intersect: false }
        },
        scales: {
          x: {
            stacked: true
        
          },
          y: {
            stacked: true,
            beginAtZero: true,
            max: 100
          }
        }
      }
    });

// chart second 

function createSingleBarChart(canvasId, value, color) {
      new Chart(document.getElementById(canvasId).getContext('2d'), {
        type: 'bar',
        data: {
          labels: [''],
          datasets: [{
            data: [value],
            backgroundColor: color,
            barThickness: 5,
            borderRadius: 5
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              beginAtZero: true,
              max: 100,
              display: false
            },
            y: {
              display: false
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: { enabled: false }
          }
        }
      });
    }

    
    createSingleBarChart('bar1', 80, '#6c04f6');
    createSingleBarChart('bar2', 65, '#ff7a49');
    createSingleBarChart('bar3', 45, '#ffc107');
    createSingleBarChart('bar4', 35, '#ffc107');
    createSingleBarChart('bar5', 25, '#08bf82');



    // line Chart 

     const ctxline = document.getElementById('lineChart').getContext('2d');

    const lineChart = new Chart(ctxline, {
      type: 'line',
      data: {
        labels: ['8AM', '10AM', '12AM', '2AM', '4AM', '6AM', '8AM'],
        datasets: [{
          label: 'Applications',
          data: [10, 190, 600, 450, 170, 120, 10],
          borderColor: '#ff7a49',
          backgroundColor: 'rgba(255, 149, 0, 0.3)',
          fill: true,
          tension: 1, 
          pointRadius: 3,
          pointBackgroundColor: '#ff7a49'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          },
          tooltip: {
            mode: 'index',
            intersect: false
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: ''
            }
          },
          y: {
            beginAtZero: true,
    min: 0,
    max: 1000,        
    ticks: {
      stepSize: 50  
    },
            title: {
              display: true,
              text: ''
            }
          }
        }
      }
    });

    // doughnutChart 
    
      const doughnutSioniq = document.getElementById('donutChart').getContext('2d');
    const donutChart = new Chart(doughnutSioniq, {
      type: 'doughnut',
      data: {
        labels: ['Male', 'Female'],
        datasets: [{
          label: 'Population',
          data: [60, 40], 
          backgroundColor: ['#6c04f6', '#ff7a49'], 
          borderColor: ['#fff', '#fff'],
          borderWidth: 2
        }]
      },
      options: {
        cutout: '85%',
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom'
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const label = context.label || '';
                const value = context.parsed;
                const total = context.chart._metasets[0].total;
                const percentage = ((value / total) * 100).toFixed(1);
                return `${label}: ${value} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
