# Faultline source inventory

Verified against public commit `298490989d585e92d32c0ef76cd462587668792c` on December 4, 2026. The live Control Room returned HTTP 200.

| Portfolio material | Original source | Transformation |
| --- | --- | --- |
| Six replay events | [V2 precommit incident](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/experiments/v2-precommit.json) | Extracted event IDs 3, 5, 6, 7, 8 and 10 from one run. Normalized timezone to UTC, preserved microseconds, and calculated elapsed milliseconds from the experiment start. Generation on event 5 refers to the owner of the blocked first attempt. |
| Recovery time | [Failure study](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/docs/failure_v2.md) | 1.583 s comes from the supervisor’s exit-to-commit observation. Replay timestamps use durable event observations. |
| Reliability counts | [Run manifest](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/benchmarks/reliability-v2/manifest.json) | Summed the ten entries under `runs`. Separate negative controls and earlier V1 recordings have different populations. |
| Capacity chart and latency | [Matched trial records](https://github.com/medhanshxverma/faultline/tree/298490989d585e92d32c0ef76cd462587668792c/benchmarks/scale-v2) | Calculated medians of three 1,000-job runs per configuration. The 50,000-job row is one trial. |
| Index study | [Methods and measurements](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/docs/performance_v2.md) | Compared the refill-only and indexed 50,000-job trials. |
| Transactions and scheduling | [Store](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/internal/lab/store.go) and [workers](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/internal/lab/worker.go) | Original portfolio explanation of claim, renewal, finish and refill paths. |
| Project roles and scope | [Case study](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/docs/v2_case_study.md) and [verification](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/docs/v2_test_report.md) | Credits product requirements and experiment design direction to Medhansh. Attributes implementation, tests, recordings and technical material to Codex. |
| Control Room screenshot | [Original screenshot](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/docs/media/v2/incident-replay.png) | Unmodified image from the project showing the original job 34 recording. The portfolio replay follows V2 job 1. |

The featured precommit run used a local timing task with a configured delay of 336 ms. Its selected events contain only test-job observations. The portfolio distributes no third-party workload files. The original study’s separate trace inputs and notices are documented in [data provenance](https://github.com/medhanshxverma/faultline/blob/298490989d585e92d32c0ef76cd462587668792c/docs/data_v2.md).

## Original project license

MIT License

Copyright (c) 2026 Faultline contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
