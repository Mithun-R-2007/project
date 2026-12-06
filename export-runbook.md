# Runbook: Paginated data exports

(Sample guideline written for testing Traceline - not a record of a real past incident.)

## Principles
- When paging through a table, the cursor must identify one exact row position. A column that can repeat, such as a timestamp, is not enough on its own: add the unique id as a tie-breaker.
- Sort by the same columns the cursor uses, and always include the id in the sort.
- Every export run must compare its row count with a COUNT(*) of the source and fail loudly on any difference.

## Verification checklist
1. Export a table where many rows share one timestamp across a page boundary and confirm every row appears exactly once.
2. Repeat with several page sizes, including a size smaller than the largest group of identical timestamps.
