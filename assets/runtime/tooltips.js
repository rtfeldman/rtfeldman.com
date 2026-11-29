// Optional enhancement: dismiss HTML/CSS readouts with Escape.
// Rendering, hover, focus, and machine selection do not need JavaScript.
(() => {
    document.querySelectorAll('.benchmark-chart').forEach(chart => {
        chart.addEventListener('keydown', event => {
            if (event.key === 'Escape') chart.classList.add('tooltip-dismissed');
        });
        chart.addEventListener('pointerover', event => {
            if (event.target.closest('button, .chart-point')) chart.classList.remove('tooltip-dismissed');
        });
        chart.addEventListener('focusin', () => chart.classList.remove('tooltip-dismissed'));
    });
})();
