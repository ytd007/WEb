# Graph Report - Web  (2026-08-26)

## Corpus Check
- 5 files · ~5,105 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 19 nodes · 20 edges · 5 communities (1 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- rules/graphify.md
- workflows/graphify.md
- app.js
- DatabaseManager
- db.js

## God Nodes (most connected - your core abstractions)
1. `DatabaseManager` - 7 edges
2. `escapeHTML()` - 3 edges
3. `generateStandaloneHTMLCode()` - 2 edges
4. `showToast()` - 2 edges
5. `DEFAULT_DB` - 1 edges
6. `graphify` - 1 edges
7. `Workflow: graphify` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (5 total, 4 thin omitted)

### Community 2 - "app.js"
Cohesion: 0.47
Nodes (3): escapeHTML(), generateStandaloneHTMLCode(), showToast()

## Knowledge Gaps
- **3 isolated node(s):** `DEFAULT_DB`, `graphify`, `Workflow: graphify`
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DatabaseManager` connect `DatabaseManager` to `db.js`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `DEFAULT_DB`, `graphify`, `Workflow: graphify` to the rest of the system?**
  _3 weakly-connected nodes found - possible documentation gaps or missing edges._