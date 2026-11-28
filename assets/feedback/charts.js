(async () => {
    const script = document.currentScript;
    const dataUrl = new URL("data.json", script.src);
    dataUrl.search = new URL(script.src).search;
    const data = await fetch(dataUrl).then(r => r.json());
    const labels = {cold:"Cold",warm:"Warm",root:"Root changed",import:"Import changed",unspecified:"Cache unspecified"};
    const names = {check:"roc check",build:"roc build --opt=dev",test:"roc test"};
    const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text !== undefined) n.textContent = text;
        return n;
    };
    const time = v => v === 0 ? "0" : v < 1 ? Math.round(v * 1000) + " ms" : Number(v.toFixed(2)) + " s";
    const tickStep = max => {
        const raw = max / 6;
        const scale = 10 ** Math.floor(Math.log10(raw));
        return [1, 2, 2.5, 5, 10].find(n => n * scale >= raw) * scale;
    };
    document.querySelectorAll(".feedback-charts").forEach(root => {
        const originalOnly = root.dataset.original === "true";
        const charts=el("div");root.append(charts);
        let observers=[];
        function render() {
            observers.forEach(o=>o.disconnect());
            observers=[];
            charts.replaceChildren();
            for(const command of ["check","build","test"]) {
                const points=data.points.filter(p=>p.loc!==null && p.command===command && (!originalOnly || p.source==="original"));
                const located=points.filter(p=>p.loc!==null);
                const maxTime=Math.max(...located.map(p=>p.seconds),.1);
                const ystep=originalOnly ? (command==="test"?.5:.2) : tickStep(maxTime);
                const ymax=originalOnly ? (command==="test"?2.5:1) : Math.ceil(maxTime/ystep)*ystep;
                const xmax=command==="test" ? 60000 : (originalOnly ? 80000 : 70000);
                const figure=el("figure","feedback-chart");
                const title=el("figcaption",null,names[command]);
                figure.append(title);
                if(originalOnly) figure.append(el("p","feedback-original-count",data.original_geometry.find(c=>c.command===command).count+" projects · median of 5 runs"));
                const legend=el("ul","feedback-legend");
                for(const key of ["cold","warm","root","import"]) {
                    const li=el("li");li.append(el("span","feedback-mark "+key),document.createTextNode(labels[key]));legend.append(li);
                }
                figure.append(legend);
                const box=el("div","feedback-chart-box");
                const ytitle=el("span","feedback-y-title");
                ytitle.append(el("code",null,names[command]),document.createTextNode(" wall time"));
                box.append(ytitle);
                const plot=el("div","feedback-plot");
                plot.setAttribute("role","group");plot.setAttribute("aria-label",names[command]+" wall time by lines of code");
                box.append(plot);
                const ysteps=Math.round(ymax/ystep);
                for(let i=0;i<=ysteps;i++){
                    const grid=el("div","feedback-y-grid");grid.style.bottom=(i/ysteps*100)+"%";grid.append(el("span",null,time(ymax*i/ysteps)));plot.append(grid);
                }
                const xticks=Array.from({length:xmax/10000+1},(_,i)=>i*10000);
                for(const value of xticks){
                    const grid=el("div","feedback-x-grid");grid.style.left=(value/xmax*100)+"%";grid.append(el("span",null,value?value/1000+"k":"0"));plot.append(grid);
                }
                const segments=[];
                // Connect each cache-condition series in line-count order.
                for(const condition of ["cold","warm","root","import"]){
                    const ps=located.filter(p=>p.condition===condition).sort((a,b)=>a.loc-b.loc);
                    for(let i=1;i<ps.length;i++){
                        const line=el("span","feedback-segment "+condition);
                        plot.append(line);
                        segments.push([line,ps[i-1],ps[i]]);
                    }
                }
                function positionLines(){
                    const w=plot.clientWidth,h=plot.clientHeight;
                    for(const [line,a,b] of segments){
                        const x=a.loc/xmax*w,y=(1-a.seconds/ymax)*h;
                        const dx=(b.loc-a.loc)/xmax*w,dy=-(b.seconds-a.seconds)/ymax*h;
                        Object.assign(line.style,{left:x+"px",top:y+"px",width:Math.hypot(dx,dy)+"px",transform:"rotate("+Math.atan2(dy,dx)+"rad)"});
                    }
                }
                const attach=window.createBenchmarkTooltip(plot);
                const conditions={cold:"with an empty cache",warm:"with a warm cache",root:"after changing the root file",import:"after changing an imported file"};
                // Faster measurements paint last, above overlapping slower points.
                for(const p of [...located].sort((a,b)=>b.seconds-a.seconds)){
                    const dot=el("button","feedback-point "+p.condition+(p.source==="original"?"":" community"));
                    dot.type="button";
                    const duration=p.seconds<1 ? Number((p.seconds*1000).toFixed(1))+" milliseconds" : Number(p.seconds.toFixed(3))+" seconds";
                    const action={check:"checking",build:"building",test:"testing"}[command];
                    const subject=p.project+" ("+p.loc.toLocaleString()+" lines including dependencies)";
                    const method=p.source==="original" ? "(median across five runs)" : "(median across three runs on "+(p.source==="rocco"?"Apple M5":"Apple M1 MacBook Air")+")";
                    const condition=p.source==="original" && p.condition==="cold" ? "with only builtins cached" : conditions[p.condition];
                    const entry=p.root ? " Entry point: "+p.root+"." : "";
                    const edited=p.condition==="import" && p.edited_import ? " Edited import: "+p.edited_import+"." : "";
                    attach(dot,{heading:names[command]+" "+condition,detail:duration+" "+action+" "+subject+"."+entry+edited,method});
                    dot.style.left=(p.loc/xmax*100)+"%";dot.style.bottom=(p.seconds/ymax*100)+"%";
                    dot.append(el("span","feedback-mark "+p.condition));
                    plot.append(dot);
                }
                figure.append(box,el("p","feedback-x-title","Lines of code including dependencies"));
                charts.append(figure);
                positionLines();
                const observer=new ResizeObserver(positionLines);observer.observe(plot);observers.push(observer);
            }
        }
        render();
    });
})().catch(error=>{
    document.querySelectorAll(".feedback-charts").forEach(n=>n.append(document.createTextNode("The charts could not load. The source measurements are linked below.")));
    console.error(error);
});
