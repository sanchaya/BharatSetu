# Engineering and data automation mandate

Deterministic automation first; AI only for complex engineering and evidence interpretation. Continue Visual Atlas in parallel. No paid infrastructure, licensing changes, educational products, exports or fundraising products without separate approval.

## Architecture
GitHub Actions orchestrates bounded, incremental source adapters, normalization, schema validation, geospatial builds, review and publication. Use static GitHub Pages delivery. External webhook servers are not required initially.

## Quality and security
Source registry records access method, reuse terms, rate limits and review status. Unreviewed candidates must never enter published historical data automatically. Preserve provenance, uncertainty and source identifiers. Use least privilege, bounded timeouts, concurrency controls, pinned dependencies, path filters and reproducible tests. Never execute untrusted source content. Do not commit unrestricted raw archives or secrets. Review source rights before collection. Keep staging separate from public atlas inputs; do not store restricted content in this public repository.

## Delivery sequence
E01 architecture; E02 source registry; E03 schemas; E04 collectors; E05 incremental ETL; E06 evidence checks; E07 event orchestration; E08 geospatial builds; E09 health reports; E10 community intake; E11 selective AI; E12 cost optimization.

Start with a read-only registry audit and fixture-based tests. Enable live collection only for explicitly reviewed sources. Measure runtime, changed records, failures and AI usage before claiming savings. Reduce hourly AI execution as deterministic jobs replace it. Keep existing development mandate and release gates.
