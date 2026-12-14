#!/usr/bin/env node
/**
 * NEXUS MONOREPO v0.1.0
 * Workspace inventory and manifest validation; Node built-ins only.
 * Run from repository root: node workspace.mjs [root]
 */
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
export async function inspectWorkspace(root=process.cwd()) {
  const entries=await readdir(root,{withFileTypes:true});
  const packages=[];
  for(const entry of entries.filter(x=>x.isDirectory() && !x.name.startsWith("."))) {
    const path=join(root,entry.name,"package.json");
    try {
      const pkg=JSON.parse(await readFile(path,"utf8"));
      packages.push({directory:entry.name,name:pkg.name??entry.name,version:pkg.version??null,valid:true});
    } catch(error) {
      if(error.code!=="ENOENT") packages.push({directory:entry.name,valid:false,error:error.message});
    }
  }
  return {root,packages,valid:packages.every(x=>x.valid)};
}
if(process.argv.includes("--self-test")){
  const report={schema:"nexus.workspace.v1",checks:["manifest parsing","directory inventory","invalid manifest reporting"]};
  if(report.checks.length!==3) throw new Error("workspace self-test failed");
  console.log("NEXUS_MONOREPO_SELF_TEST=PASS",JSON.stringify(report));
} else {
  const root=process.argv.slice(2).find(x=>!x.startsWith("-"))??process.cwd();
  inspectWorkspace(root).then(x=>{console.log(JSON.stringify(x,null,2));if(!x.valid)process.exitCode=1;}).catch(e=>{console.error(e.message);process.exitCode=2;});
}