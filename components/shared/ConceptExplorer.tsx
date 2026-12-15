"use client";
import { useMemo, useState } from "react";
import type { DeepDive } from "@/lib/deep-dive";
export default function ConceptExplorer({slug,title,concept}:{slug:string;title:string;concept:DeepDive["concept"]}){
 const [value,setValue]=useState(concept.initial);
 const result=useMemo(()=>{
  if(slug==="linear-regression")return {metric:`Slope = ${value.toFixed(2)}`,detail:`For a one-unit increase in x, the model's predicted y changes by ${value.toFixed(2)} units, holding the other terms fixed.`};
  if(slug==="logistic-regression")return {metric:`Sigmoid at z=${value.toFixed(2)}: ${(100/(1+Math.exp(-value))).toFixed(1)}%`,detail:"This is the logistic transformation of a score z. A separate decision threshold converts probability into a class."};
  if(slug==="k-means")return {metric:`Requested clusters: ${Math.round(value)}`,detail:"The cluster count controls how many centroids the algorithm fits. Compare compactness, stability and whether the resulting groups are useful."};
  if(slug==="random-forests")return {metric:`Ensemble size: ${Math.round(value)} trees`,detail:"A larger forest averages more randomized trees. Stability may improve before computational cost becomes unnecessary."};
  if(slug==="decision-trees")return {metric:`Maximum depth: ${Math.round(value)}`,detail:"Depth controls the number of successive decision levels. More depth increases flexibility and overfitting risk."};
  if(slug==="knn")return {metric:`Neighbour count: ${Math.round(value)}`,detail:"The prediction uses the nearest k training observations. Odd k can reduce ties in binary classification but does not solve class imbalance."};
  if(slug==="pca")return {metric:`Retained components: ${Math.round(value)}`,detail:"The first components are ordered by explained variance. Actual cumulative variance must be calculated from the dataset's covariance/SVD."};
  if(slug==="svm")return {metric:`Regularization C: ${value.toFixed(2)}`,detail:"Higher C penalizes margin violations more strongly; lower C allows a wider margin with more training errors."};
  if(slug==="naive-bayes")return {metric:`Smoothing α: ${value.toFixed(2)}`,detail:"Additive smoothing gives unseen tokens non-zero likelihood. Very strong smoothing weakens the influence of observed words."};
  if(slug==="face-detection")return {metric:`Overlap threshold: ${value.toFixed(2)}`,detail:"Non-maximum suppression uses box overlap to remove duplicate detections. Lower values suppress more overlapping boxes."};
  if(slug==="manifold-learning")return {metric:`Neighbourhood size: ${Math.round(value)}`,detail:"The local graph controls which observations are connected. Too small can disconnect it; too large can erase local manifold structure."};
  return {metric:`${concept.parameter}: ${value.toFixed(2)} ${concept.unit}`,detail:concept.explanation};
 },[slug,value,concept]);
 return <div className="rounded-2xl border border-line bg-surface/50 p-5"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-cyan">03 / Interactive concept explorer</p><h3 className="mt-1 text-lg font-semibold">Explore one core parameter in {title}</h3><p className="mt-2 text-sm leading-6 text-muted">This control isolates a concept so you can understand what the parameter means before running a complete experiment.</p><div className="mt-6 grid gap-6 md:grid-cols-[1fr_1fr] md:items-center"><label className="block text-sm"><span className="flex items-center justify-between gap-2"><span>{concept.parameter}</span><strong className="font-mono text-cyan">{value.toFixed(2)} {concept.unit}</strong></span><input type="range" min={concept.min} max={concept.max} step={(concept.max-concept.min)/100} value={value} onChange={e=>setValue(Number(e.target.value))} className="mt-4 w-full accent-cyan"/><span className="mt-1 flex justify-between text-[10px] text-muted"><span>{concept.min}</span><span>{concept.max}</span></span></label><div className="rounded-xl border border-cyan/20 bg-cyan/5 p-4"><p className="text-xs uppercase tracking-wider text-cyan">Live interpretation</p><p className="mt-2 text-xl font-semibold">{result.metric}</p><p className="mt-2 text-sm leading-6 text-muted">{result.detail}</p></div></div></div>;
}
