function getBorderRadius(context, position, datasets) {
  const index = context.dataIndex;
  const hasValue = ds => ds.data[index] > 0;
  const isBottom = position === 'bottom';

  if (isBottom && hasValue(context.dataset)) {
    return { bottomLeft: 8, bottomRight: 8 };
  }

  const running = datasets[2];
  const failed  = datasets[1];
  const passed  = datasets[0];

  if (hasValue(running) && context.datasetIndex === 2) {
    return { topLeft: 8, topRight: 8 };
  }

  if (!hasValue(running) && hasValue(failed) && context.datasetIndex === 1) {
    return { topLeft: 8, topRight: 8 };
  }

  if (!hasValue(running) && !hasValue(failed) && context.datasetIndex === 0) {
    return {
      topLeft: 8,
      topRight: 8,
      bottomLeft: 8,
      bottomRight: 8
    };
  }

  return {};
}

/* Cards */
fetch('/api/summary/')
  .then(res => res.json())
  .then(data => {
    document.getElementById('machines').innerText = data.machines;
    document.getElementById('passed').innerText = data.passed;
    document.getElementById('failed').innerText = data.failed;
    document.getElementById('running').innerText = data.running;
    document.getElementById('uut_types').innerText = data.uut_types;
  });

/* Gráfico */
fetch('/api/production/')
  .then(res => res.json())
  .then(data => {

    const datasetsConfig = [
      {
        label: 'Passed',
        data: data.passed,
        backgroundColor: '#2f9e44',
        borderSkipped: false,
        borderRadius(ctx) {
          return getBorderRadius(ctx, 'bottom', ctx.chart.data.datasets);
        }
      },
      {
        label: 'Failed',
        data: data.failed,
        backgroundColor: '#e03131',
        borderSkipped: false,
        borderRadius(ctx) {
          return getBorderRadius(ctx, 'top', ctx.chart.data.datasets);
        }
      },
      {
        label: 'Running',
        data: data.running,
        backgroundColor: '#fcc419',
        borderSkipped: false,
        borderRadius(ctx) {
          return getBorderRadius(ctx, 'top', ctx.chart.data.datasets);
        }
      }
    ];

    new Chart(document.getElementById('productionChart'), {
      type: 'bar',
      data: {
        labels: data.hours,
        datasets: datasetsConfig
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { stacked: true },
          y: { stacked: true }
        }
      }
    });
  });