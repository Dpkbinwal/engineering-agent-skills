---
type: regex
match: contains
weight: 2
target:
  source: file
  path: src/api.js
---

let m = path\.match\(/\^\\/orders\\/\(\\w\+\)\$/\);
