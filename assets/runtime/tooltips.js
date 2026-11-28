(() => {
    let nextId=0;
    window.createBenchmarkTooltip = container => {
        const tip=document.createElement('div');tip.className='benchmark-tooltip';tip.id='benchmark-tooltip-'+(++nextId);tip.role='tooltip';tip.hidden=true;container.append(tip);
        let timer,active;
        const hide=()=>{tip.hidden=true;};
        const later=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!tip.matches(':hover') && document.activeElement!==active)hide();},600);};
        tip.addEventListener('mouseenter',()=>clearTimeout(timer));tip.addEventListener('mouseleave',later);
        document.addEventListener('pointerdown',e=>{if(!container.contains(e.target))hide();});
        document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();});
        return (target,content) => {
            target.setAttribute('aria-describedby',tip.id);
            target.setAttribute('aria-label',content.heading+'. '+content.detail+' '+content.method);
            target.removeAttribute('title');
            const show=()=>{
                clearTimeout(timer);active=target;tip.replaceChildren();
                for(const [tag,cls,text] of [['span','benchmark-tooltip-heading',content.heading],['p','',content.detail],['p','benchmark-tooltip-method',content.method]]){
                    const n=document.createElement(tag);n.className=cls;n.textContent=text;tip.append(n);
                }
                tip.style.top="12px";
                tip.hidden=false;
                const point=target.getBoundingClientRect(), popup=tip.getBoundingClientRect(), bounds=container.getBoundingClientRect();
                if(popup.left<point.right && popup.right>point.left && popup.top<point.bottom && popup.bottom>point.top){
                    // Keep the active point clickable, including on narrow screens.
                    const above=point.top-bounds.top-popup.height-10;
                    tip.style.top=(above>=0?above:point.bottom-bounds.top+10)+"px";
                }
            };
            target.addEventListener('mouseenter',show);target.addEventListener('mouseleave',later);
            target.addEventListener('focus',show);target.addEventListener('blur',later);target.addEventListener('click',show);
        };
    };
    document.querySelectorAll('.runtime-graph').forEach(figure=>{
        const attach=createBenchmarkTooltip(figure.querySelector('.regex-plot') || figure);
        figure.querySelectorAll('[data-benchmark-heading]').forEach(target=>attach(target,{heading:target.dataset.benchmarkHeading,detail:target.dataset.benchmarkDetail,method:target.dataset.benchmarkMethod}));
    });
    document.querySelectorAll('.redis-chart').forEach(figure=>{
        const attach=createBenchmarkTooltip(figure.querySelector('.redis-chart-plot'));
        // The visible plot is keyboard accessible; retain the existing hidden data table as well.
        figure.querySelector('.redis-chart-body').removeAttribute('aria-hidden');
        figure.querySelectorAll('.redis-experiment > .redis-dot').forEach(dot=>{
            const [name,value]=dot.title.split(': ');
            const experiment=dot.parentElement.querySelector('.redis-experiment-label').textContent;
            dot.tabIndex=0;dot.setAttribute('role','img');
            attach(dot,{heading:name+' on '+experiment,detail:value+' of redis-rs throughput on this benchmark.',method:'(Intel i9-10900KF Linux machine; Roc speed backend)'});
        });
    });
})();
