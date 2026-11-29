(() => {
    const dataUrl = new URL('roux-conduit.json', document.currentScript.src);
    document.addEventListener('DOMContentLoaded', async () => {
        const roots = document.querySelectorAll('.roux-conduit-chart');
        try {
            const response = await fetch(dataUrl);
            if (!response.ok) throw new Error(`Benchmark data: HTTP ${response.status}`);
            const data = await response.json();
            const colors = { roux:'var(--roc-color)', 'fourneau-zig':'#d4ad24', axum:'#de6267', go:'#00add8' };
            const order = ['roux', 'fourneau-zig', 'axum', 'go'];
            const make = (tag, cls, text) => {
                const node = document.createElement(tag);
                if (cls) node.className = cls;
                if (text !== undefined) node.textContent = text;
                return node;
            };
            const x = point => point.offered_rps / 12000;
            const y = point => Math.log10(point.p99_ms) / 5;
            for (const root of roots) {
                const plot = root.querySelector('.feedback-plot');
                const legend = root.querySelector('.feedback-legend');
                const attach = window.createBenchmarkTooltip(plot);
                for (let i = 0; i <= 5; i++) {
                    const grid = make('div', 'feedback-y-grid');
                    grid.style.bottom = `${i * 20}%`;
                    grid.append(make('span', 'benchmark-tick', ['1 ms','10 ms','100 ms','1 s','10 s','100 s'][i]));
                    plot.append(grid);
                }
                for (let value = 0; value <= 12000; value += 2000) {
                    const grid = make('div', 'feedback-x-grid');
                    grid.style.left = `${value / 120}%`;
                    grid.append(make('span', 'benchmark-tick', value ? `${value / 1000}k` : '0'));
                    plot.append(grid);
                }
                const segments = [];
                for (const name of order) {
                    const li = make('li');
                    li.style.setProperty('--feedback-color', colors[name]);
                    li.append(make('span','feedback-mark conduit-mark'), make('code', null, name));
                    legend.append(li);
                }
                // Paint axum after Go so its line and markers remain visible
                // where the two measurements overlap; keep the legend order.
                const paintOrder = ['roux', 'fourneau-zig', 'go', 'axum'];
                for (const name of paintOrder) {
                    const points = data.series.find(series => series.name === name).points;
                    for (let i = 0; i < points.length; i++) {
                        const point = points[i];
                        if (i) {
                            const line = make('span','feedback-segment');
                            line.style.setProperty('--feedback-color', colors[name]);
                            plot.append(line);
                            segments.push([line, points[i - 1], point]);
                        }
                        const dot = make('button','feedback-point');
                        dot.type = 'button';
                        dot.style.setProperty('--feedback-color', colors[name]);
                        dot.style.left = `${x(point) * 100}%`;
                        dot.style.bottom = `${y(point) * 100}%`;
                        dot.dataset.series = name;
                        dot.dataset.offeredRps = point.offered_rps;
                        dot.dataset.p99Ms = point.p99_ms;
                        const duration = point.p99_ms < 1000 ? `${Number(point.p99_ms.toFixed(2))} ms` : `${Number((point.p99_ms / 1000).toFixed(2))} s`;
                        attach(dot, {heading:name, detail:`${point.offered_rps.toLocaleString()} incoming req/s · ${duration} p99`, method:''});
                        dot.append(make('span','feedback-mark conduit-mark'));
                        plot.append(dot);
                    }
                }
                const positionLines = () => {
                    const width = plot.clientWidth, height = plot.clientHeight;
                    for (const [line, a, b] of segments) {
                        const dx = (x(b) - x(a)) * width, dy = (y(a) - y(b)) * height;
                        Object.assign(line.style, {left:`${x(a) * width}px`, top:`${(1 - y(a)) * height}px`, width:`${Math.hypot(dx,dy)}px`, transform:`rotate(${Math.atan2(dy,dx)}rad)`});
                    }
                };
                positionLines();
                new ResizeObserver(positionLines).observe(plot);
            }
        } catch (error) {
            for (const root of roots) {
                const link = document.createElement('a');
                link.href = dataUrl;
                link.textContent = 'Read the benchmark data';
                root.append('The chart could not load. ', link);
            }
            console.error(error);
        }
    });
})();
