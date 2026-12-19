"use client";
import { useMemo, useState } from "react";

type Param = { key: string; label: string; min: number; max: number; step?: number; initial: number; unit?: string };
const PARAMS: Record<string, [Param, Param]> = {
  "intro-ml":[{key:"complexity",label:"Model complexity",min:1,max:10,initial:5},{key:"noise",label:"Data noise",min:0,max:10,initial:3}],
  "math-foundations":[{key:"rate",label:"Learning rate",min:1,max:100,initial:20,unit:"/100"},{key:"steps",label:"Gradient steps",min:1,max:30,initial:12}],
  "data-representation":[{key:"features",label:"Number of features",min:2,max:20,initial:8},{key:"sparsity",label:"Sparsity",min:0,max:90,initial:40,unit:"%"}],
  "scikit-learn":[{key:"train",label:"Training split",min:50,max:90,initial:80,unit:"%"},{key:"depth",label:"Pipeline stages",min:1,max:8,initial:4}],
  "data-acquisition":[{key:"records",label:"Records collected",min:10,max:100,initial:60},{key:"missing",label:"Missing records",min:0,max:40,initial:8,unit:"%"}],
  "wrangling-preprocessing":[{key:"missing",label:"Missing values",min:0,max:50,initial:20,unit:"%"},{key:"outliers",label:"Outlier strength",min:0,max:10,initial:4}],
  "feature-engineering":[{key:"degree",label:"Polynomial degree",min:1,max:6,initial:2},{key:"noise",label:"Noise level",min:0,max:10,initial:3}],
  "training-validation":[{key:"train",label:"Training split",min:50,max:90,initial:70,unit:"%"},{key:"folds",label:"CV folds",min:2,max:10,initial:5}],
  knn:[{key:"k",label:"Number of neighbours (K)",min:1,max:15,initial:5},{key:"metric",label:"Distance weighting",min:1,max:2,initial:1,unit:" (1=uniform, 2=distance)"}],
  "naive-bayes":[{key:"prior",label:"Class prior",min:10,max:90,initial:50,unit:"%"},{key:"smooth",label:"Variance smoothing",min:1,max:20,initial:5}],
  "linear-regression":[{key:"slope",label:"True slope",min:-10,max:10,initial:4,step:1},{key:"noise",label:"Noise level",min:0,max:10,initial:3}],
  "logistic-regression":[{key:"threshold",label:"Decision threshold",min:10,max:90,initial:50,unit:"%"},{key:"regularization",label:"Regularization strength",min:1,max:10,initial:3}],
  svm:[{key:"c",label:"C (regularization)",min:1,max:20,initial:5},{key:"margin",label:"Margin preference",min:1,max:10,initial:5}],
  "decision-trees":[{key:"depth",label:"Maximum tree depth",min:1,max:10,initial:4},{key:"samples",label:"Minimum samples per leaf",min:1,max:20,initial:3}],
  "random-forests":[{key:"trees",label:"Number of trees",min:1,max:50,initial:15},{key:"features",label:"Features per split",min:1,max:10,initial:3}],
  pca:[{key:"components",label:"Principal components",min:1,max:3,initial:2},{key:"correlation",label:"Feature correlation",min:0,max:100,initial:70,unit:"%"}],
  "manifold-learning":[{key:"neighbors",label:"Neighborhood size",min:2,max:20,initial:8},{key:"dimensions",label:"Output dimensions",min:1,max:3,initial:2}],
  "k-means":[{key:"k",label:"Number of clusters (K)",min:2,max:6,initial:3},{key:"iterations",label:"Update iterations",min:1,max:20,initial:8}],
  "face-detection":[{key:"threshold",label:"Detection threshold",min:10,max:90,initial:55,unit:"%"},{key:"scales",label:"Image pyramid scales",min:1,max:8,initial:4}],
};

const defaults = (slug:string) => Object.fromEntries((PARAMS[slug] || PARAMS["intro-ml"]).map(p=>[p.key,p.initial]));
const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(b,n));
const sigmoid=(x:number)=>1/(1+Math.exp(-x));

function calculate(slug:string,v:Record<string,number>) {
  switch(slug) {
    case "knn": {
      const ds=[0.42,0.68,0.91,1.12,1.34,1.58,1.76,2.02,2.2,2.48,2.7,2.95,3.1,3.4,3.7];
      const chosen=ds.slice(0,v.k); const weights=chosen.map(d=>v.metric===2?1/Math.max(d,0.01):1); const positive=chosen.reduce((s,d,i)=>s+(d<1.6?weights[i]:0),0); const score=positive/weights.reduce((a,b)=>a+b,0);
      return {primary:score>=.5?"Class A":"Class B",secondary:`Nearest ${v.k} neighbours; ${Math.round(score*100)}% vote for Class A`,detail:`Distances used: ${chosen.map(x=>x.toFixed(2)).join(", ")}. ${v.metric===2?"Inverse-distance weights are used, so closer points have more influence.":"Each neighbour receives one equal vote."}`};
    }
    case "k-means": {
      const actual=Math.min(v.k,6); const inertia=(1000/(actual*1.7))*(1+1/(v.iterations*.7));
      return {primary:`${actual} clusters`,secondary:`Illustrative within-cluster sum of squares: ${inertia.toFixed(1)}`,detail:`After ${v.iterations} centroid update(s), the displayed objective estimate decreases as assignments and centroids stabilize. More iterations do not guarantee a global optimum.`};
    }
    case "linear-regression": return {primary:`y = ${v.slope}x + 2`,secondary:`Slope = ${v.slope}; intercept = 2`,detail:`For the synthetic points generated here, the target trend is set to y = ${v.slope}x + 2. Noise level ${v.noise}/10 adds scatter around the trend; least-squares fitting minimizes the sum of squared residuals.`};
    case "logistic-regression": {const p=sigmoid(1.4);return {primary:p*100>=v.threshold?"Positive class":"Negative class",secondary:`P(y=1|x) = ${(p*100).toFixed(1)}% · threshold ${v.threshold}%`,detail:`The probability is compared with your threshold. Raising the threshold makes positive predictions harder. Regularization strength is ${v.regularization}; stronger regularization penalizes large coefficients.`};}
    case "naive-bayes": {const likelihood=.72, prior=v.prior/100, post=(likelihood*prior)/(likelihood*prior+(1-likelihood)*(1-prior));return {primary:post>=.5?"Class A":"Class B",secondary:`Posterior P(A|x) ≈ ${(post*100).toFixed(1)}%`,detail:`Bayes rule combines likelihood 0.72 with prior ${v.prior}%. Smoothing control = ${v.smooth}; in a fitted GaussianNB model this stabilizes very small feature variances.`};}
    case "decision-trees": {const impurity=1-Math.pow(.7,2)-Math.pow(.3,2);return {primary:`Max depth ${v.depth}`,secondary:`Example Gini impurity = ${impurity.toFixed(2)}`,detail:`A split is useful when its weighted child impurity is below the parent impurity. Leaf-size floor = ${v.samples}; increasing it usually makes the tree simpler and can reduce overfitting.`};}
    case "random-forests": {const p=.7, n=v.trees;return {primary:`${n} trees vote`,secondary:`Illustrative ensemble confidence ≈ ${(100*(.5+.2*(1-Math.exp(-n/10)))).toFixed(1)}%`,detail:`Each tree sees a bootstrap sample and considers ${v.features} candidate feature(s) per split. The forest aggregates individual tree predictions; the confidence figure is a teaching illustration, not a trained-model score.`};}
    case "pca": {const corr=v.correlation/100;const vals=[1+corr,1-corr,.25];const total=vals.reduce((a,b)=>a+b,0);const retained=vals.slice(0,v.components).reduce((a,b)=>a+b,0)/total;return {primary:`${(retained*100).toFixed(1)}% variance retained`,secondary:`${v.components} component(s) selected`,detail:`Illustrative eigenvalue proportions are derived from correlation setting ${v.correlation}%. Keeping more principal components preserves more variance but reduces dimensionality less.`};}
    case "svm": {const margin=2/(1+v.c*.12);return {primary:`Margin width ≈ ${margin.toFixed(2)}`,secondary:`C = ${v.c} · margin preference = ${v.margin}`,detail:`A linear SVM chooses a separating hyperplane while balancing margin size and classification errors. Higher C penalizes training errors more strongly and often narrows the margin.`};}
    case "math-foundations": {let w=4;const lr=v.rate/100;for(let i=0;i<v.steps;i++)w-=lr*2*w;return {primary:`w after descent = ${w.toFixed(4)}`,secondary:`Learning rate ${lr.toFixed(2)} · ${v.steps} steps`,detail:`For f(w)=w², gradient = 2w. Starting at w=4, each update is w ← w − α(2w). This is an actual gradient-descent calculation.`};}
    case "training-validation": return {primary:`${v.train}% train / ${100-v.train}% test`,secondary:`${v.folds}-fold cross-validation`,detail:`The held-out test portion should remain untouched during model selection. In ${v.folds}-fold CV, training data is divided into folds and each fold takes a turn as validation data.`};
    case "feature-engineering": return {primary:`${v.degree} polynomial degree`,secondary:`${v.degree+1} terms including intercept`,detail:`A single numeric feature x can be expanded to [1, x, x², …, x^${v.degree}]. Noise level ${v.noise}/10 illustrates why higher-degree features can overfit.`};
    case "wrangling-preprocessing": return {primary:`${100-v.missing}% observed values`,secondary:`Outlier strength ${v.outliers}/10`,detail:`Missingness rate is ${v.missing}%. Imputation, scaling and robust outlier treatment must be learned on training data only to avoid leakage.`};
    case "data-acquisition": return {primary:`${Math.round(v.records*(1-v.missing/100))} usable records`,secondary:`${v.records} collected · ${v.missing}% missing`,detail:`Estimated usable records = collected records × (1 − missing rate). Collection quality also depends on permission, provenance, coverage and sampling bias.`};
    case "data-representation": return {primary:`${v.features} feature dimensions`,secondary:`Approx. ${Math.round(v.features*(1-v.sparsity/100))} non-zero values per row`,detail:`A sparse representation stores mostly non-zero entries. Increasing sparsity reduces the number of active feature values in this simplified example.`};
    case "scikit-learn": return {primary:`${v.train}% training data`,secondary:`${v.depth} pipeline stage(s)`,detail:`A typical sklearn workflow uses preprocessing and an estimator in a Pipeline, then calls fit and predict. Fit preprocessing only on the training split.`};
    case "intro-ml": {const bias=clamp(100-v.complexity*9,10,95), variance=clamp(v.complexity*8+v.noise*2,5,95);return {primary:`Complexity ${v.complexity}/10`,secondary:`Bias indicator ${bias} · variance indicator ${variance}`,detail:`Increasing model complexity can reduce underfitting (bias) while increasing sensitivity to training data (variance). Noise level ${v.noise}/10 makes generalization harder. Indicators are conceptual, not measured metrics.`};}
    case "manifold-learning": return {primary:`${v.dimensions}D embedding`,secondary:`${v.neighbors} neighbors in local graph`,detail:`The neighborhood size controls which local relationships are preserved. Too few neighbors can fragment the manifold; too many can erase local structure.`};
    case "face-detection": return {primary:`${v.threshold}% detection threshold`,secondary:`${v.scales} image-pyramid scale(s)`,detail:`A cascade evaluates candidate windows at multiple image scales. Raising the threshold generally reduces false positives but can miss more faces. This is a parameter demonstration, not a live camera detector.`};
    default:return {primary:"Interactive model",secondary:"Parameters updated",detail:"Change the controls to explore how the algorithm responds."};
  }
}

export default function AlgorithmWorkbench({slug,title}:{slug:string;title:string}) {
  const params=PARAMS[slug] || PARAMS["intro-ml"];
  const [values,setValues]=useState<Record<string,number>>(()=>defaults(slug));
  const result=useMemo(()=>calculate(slug,values),[slug,values]);
  const points=useMemo(()=>Array.from({length:34},(_,i)=>{
    const x=34+(i*67)%330;
    const base=30+((i*47)%170);
    const y=clamp(base+(Math.sin(i*1.7)*(values.noise??values.outliers??5)*3),18,205);
    return {x,y,group:i%3};
  }),[values]);
  return <section className="overflow-hidden rounded-2xl border border-[#33445F] bg-[#101827] text-slate-100">
    <div className="border-b border-white/10 bg-gradient-to-r from-[#18283D] to-[#17172D] p-5 sm:p-6">
      <p className="font-mono text-[10px] uppercase tracking-[.22em] text-cyan-300">Interactive algorithm lab · live parameters</p>
      <h3 className="mt-2 text-xl font-semibold">{title} — Experiment with variables</h3>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Change the controls and observe the calculated output. Each topic has its own relevant parameters; sample values are educational and are not presented as trained-model results.</p>
    </div>
    <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="space-y-5 rounded-xl border border-white/10 bg-white/[.035] p-4">
        <div className="flex items-center justify-between"><h4 className="font-semibold">Control variables</h4><button onClick={()=>setValues(defaults(slug))} className="text-xs text-cyan-300 hover:text-white">Reset</button></div>
        {params.map(p=><label key={p.key} className="block">
          <span className="flex items-center justify-between gap-3 text-sm"><span className="text-slate-200">{p.label}</span><strong className="font-mono text-cyan-200">{values[p.key]}{p.unit==="%"?"%":""}</strong></span>
          <input aria-label={p.label} type="range" min={p.min} max={p.max} step={p.step??1} value={values[p.key]} onChange={e=>setValues(old=>({...old,[p.key]:Number(e.target.value)}))} className="mt-3 w-full accent-cyan-300"/>
          <span className="mt-1 flex justify-between font-mono text-[10px] text-slate-500"><span>{p.min}</span><span>{p.max}{p.unit==="%"?"%":""}</span></span>
        </label>)}
        <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/[.06] p-3 text-xs leading-5 text-slate-300"><strong className="text-cyan-200">Experiment tip:</strong> Move one variable at a time so you can identify which parameter changes the output.</div>
      </div>
      <div className="space-y-4">
        <div className="rounded-xl border border-white/10 bg-[#0B1220] p-4">
          <div className="flex items-center justify-between"><h4 className="font-semibold">Live visualization</h4><span className="rounded-full border border-cyan-300/20 px-2 py-1 text-[9px] font-mono text-cyan-200">SYNTHETIC DATA</span></div>
          <svg viewBox="0 0 400 230" role="img" aria-label={`Interactive synthetic data plot for ${title}`} className="mt-3 w-full">
            <defs><linearGradient id="wbLine" x1="0" x2="1"><stop stopColor="#5DD9E8"/><stop offset="1" stopColor="#A78BFA"/></linearGradient></defs>
            {[40,80,120,160,200].map(y=><line key={y} x1="25" x2="380" y1={y} y2={y} stroke="#263449" strokeWidth="1"/>)}
            {[40,100,160,220,280,340].map(x=><line key={x} x1={x} x2={x} y1="15" y2="210" stroke="#263449" strokeWidth="1"/>)}
            {points.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={3+(values.k?Math.max(0,5-values.k/3):0)} fill={["#62D7E8","#F08BC3","#F6B96B"][p.group]} opacity=".85"/>)}
            <path d={`M 28 ${clamp(170-(values.slope??values.complexity??4)*8,30,195)} L 375 ${clamp(170-(values.slope??values.complexity??4)*8-((values.slope??4)*7),25,200)}`} stroke="url(#wbLine)" strokeWidth="3" fill="none" strokeLinecap="round"/>
            <text x="28" y="224" fill="#8394AA" fontSize="9">Feature / input →</text><text x="8" y="14" fill="#8394AA" fontSize="9">Output</text>
          </svg>
          <p className="mt-1 text-[10px] leading-4 text-slate-500">The plot responds to the controls and represents a generated teaching dataset. Topic-specific numeric results are calculated below.</p>
        </div>
        <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/[.055] p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-200">Calculated output</p>
          <p className="mt-2 text-2xl font-semibold text-white">{result.primary}</p>
          <p className="mt-1 text-sm text-cyan-100">{result.secondary}</p>
          <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-6 text-slate-300">{result.detail}</p>
        </div>
      </div>
    </div>
  </section>;
}
