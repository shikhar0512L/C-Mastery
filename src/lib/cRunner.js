const API_KEY = import.meta.env.VITE_ONLINECOMPILER_API_KEY;
const WORKER_URL = "https://cmastery-api-proxy.shikhar-intelligence123.workers.dev/";
const COMPILER_ID = "gcc-15";

let compilerStatus = API_KEY ? "ready" : "missing_key";
const listeners = new Set();

export function normalizeOutput(output = "") {
  return String(output ?? "").trim().replace(/\s+/g, " ");
}

export function getCompilerStatus() {
  return compilerStatus;
}

export function subscribeCompilerStatus(cb) {
  listeners.add(cb);
  cb(compilerStatus);
  return () => listeners.delete(cb);
}

function setStatus(status) {
  compilerStatus = status;
  listeners.forEach((cb) => cb(status));
}

export async function runC(code, stdin = "") {
  if (!API_KEY) {
    setStatus("missing_key");
    throw new Error("Missing VITE_ONLINECOMPILER_API_KEY in .env.local");
  }

  setStatus("running");
  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: API_KEY,
      },
      body: JSON.stringify({
        compiler: COMPILER_ID,
        code,
        input: stdin,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      setStatus("error");
      throw new Error(`Compiler request failed: ${response.status} — ${errText}`);
    }

    const data = await response.json();
    setStatus("ready");

    return {
      stdout: data.output || "",
      stderr: data.error || "",
      compileOutput: "",
      status: data.status === "success" ? "Accepted" : "Runtime Error",
      time: data.time ? String(data.time) : "0",
      memory: data.memory ? String(data.memory) : "0",
      raw: data,
    };
  } catch (err) {
    setStatus("error");
    throw err;
  }
}

export async function runCodeChallenge(code, testCases = []) {
  const results = [];
  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    try {
      const run = await runC(code, tc.input || "");
      const actual = (run.stdout || "").trim();
      const expected = (tc.expectedOutput || "").trim();
      const exitStatusAccepted =
        run.status === "Accepted" || tc.allowNonZeroExit === true;
      const passed =
        exitStatusAccepted &&
        normalizeOutput(actual) === normalizeOutput(expected);

      results.push({
        index: i + 1,
        passed,
        input: tc.input || "",
        expected,
        actual,
        status: run.status,
        stderr: run.stderr,
        time: run.time,
        memory: run.memory,
      });
    } catch (err) {
      results.push({
        index: i + 1,
        passed: false,
        error: err.message,
      });
    }
  }

  const passedCount = results.filter((r) => r.passed).length;
  return {
    passed: passedCount === testCases.length && testCases.length > 0,
    results,
    summary: `${passedCount}/${testCases.length} test cases passed`,
  };
}

export async function runOutputMatch(code, expectedOutput, stdin = "") {
  const run = await runC(code, stdin);
  const actual = (run.stdout || "").trim();
  const expected = (expectedOutput || "").trim();
  return {
    passed:
      run.status === "Accepted" &&
      normalizeOutput(actual) === normalizeOutput(expected),
    actual,
    expected,
    status: run.status,
    stderr: run.stderr,
  };
}

export const testC = runCodeChallenge;