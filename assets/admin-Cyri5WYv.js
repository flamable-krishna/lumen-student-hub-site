import{c as r,u as o,w as c}from"./index-DBocnNcm.js";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=r("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]),s="c78cee787b0a36d5cc9cc4e525aae577bf289bfb00593e30701cd08752b354e9",i="lumen-admin-v1:";async function y(e){const t=new TextEncoder().encode(i+e),a=await crypto.subtle.digest("SHA-256",t);return Array.from(new Uint8Array(a)).map(n=>n.toString(16).padStart(2,"0")).join("")}function p(e){return!e||e===s}function u(){const e=new Uint8Array(4);return crypto.getRandomValues(e),Array.from(e).map(t=>t.toString(16).padStart(2,"0").toUpperCase()).join("")}async function A(e,t=""){try{await o.getState().createRow("admin_logs",{id:c(),action:e,detail:t.slice(0,400),created_at:new Date().toISOString()})}catch(a){console.error("Admin log failed:",a)}}export{l as D,u as g,y as h,p as i,A as l};
