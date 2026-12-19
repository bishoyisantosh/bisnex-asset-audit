const {day,auditAssets}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
let a=auditAssets("A|PC|2026-01-01|2025-01-01","2026-01-02",90);check(a[0].warranty==="Expired"&&a[0].inspection==="Due");check(auditAssets("A|PC||","2026-01-02",90)[0].attention);
console.log("Passed "+count+" assertions.");
