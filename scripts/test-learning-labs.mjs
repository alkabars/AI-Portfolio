// Runs the existing educational calculation checks without third-party dependencies.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const tests = [
  "accessibility-auditor/tests.mjs",
  "calibration-lab/tests.mjs",
  "complex-systems/tests.mjs",
  "data-leakage-lab/test.mjs",
  "evidence-labs/tests.mjs",
  "fairness-auditor/tests.mjs",
  "hallucination-benchmark/tests.mjs",
  "multiple-testing-lab/tests.mjs",
  "pathway-enrichment-lab/test.mjs",
  "phenotype-evidence-lab/test.mjs",
  "research-evidence-explorer/tests.mjs",
  "sequence-alignment-lab/tests.mjs",
  "trial-representation/tests.mjs"
];
let failures = 0;
for (const test of tests) {
  console.log('\n--- '+test+' ---');
  const result = spawnSync(process.execPath, [test], {cwd:root, stdio:'inherit', timeout:60000});
  if (result.error || result.status !== 0) {
    failures++;
    console.error('FAILED:',test,result.error?.message ?? result.status);
  }
}
console.log('\n'+(tests.length-failures)+'/'+tests.length+' suites passed');
if (failures) process.exitCode = 1;
