---
layout: item
title: "ALiF data for learning platforms"
layer_label: "Layer 4 · Policy and adoption · Data exchange"
layer_key: l4
summary: "Use the ALiF 2.0 codes, definitions and level descriptions in a curriculum map, a spreadsheet or a learning platform."
status: active
status_label: "Available in English"
version: "ALiF Standard v2.0"
audience: "Curriculum teams, platform developers and data managers"
updated: "December 2026"
related:
  - {title: "Compare frameworks", url: "/adoption/framework-concordance-tables/"}
  - {title: "Components and sub-competencies", url: "/standard/components/"}
  - {title: "Conformance evidence checklist", url: "/adoption/evidence-checklist/"}
  - {title: "Architecture Document", url: "/governance/architecture-document/"}
---

## Choose a format

Both files contain the same 16 English records and 48 illustrative level descriptions. The site generates them from the [published component pages]({{ '/standard/components/' | relative_url }}).

<ul class="files">
<li><a href="/data/v2.0/competencies.csv" download="ALiF-2.0-competencies.csv">Download CSV <span>Spreadsheet ↓</span></a></li>
<li><a href="/data/v2.0/competencies.json" download="ALiF-2.0-competencies.json">Download JSON <span>Structured data ↓</span></a></li>
</ul>

Developers can also [open the JSON directly](/data/v2.0/competencies.json). The JSON is an array of objects. The CSV uses the same field names as its header row and UTF-8 encoding. Import the edition and codes as text.

## Keep the source visible

| Fields | How to use them |
|:---|:---|
| `standard`, `edition`, `language`, `code` | Together these identify a record. Keep the code when translating a task. |
| `component_code`, `component` | Group the records into the five ALiF components. |
| `name`, `definition` | Display the published skill alongside its code. |
| `illustrative_L1_foundation`, `illustrative_L2_intermediate`, `illustrative_L3_advanced` | Compare what practice can look like at each level. |
| `source`, `descriptor_source` | Link back to the skill and keep the origin of its examples visible. |
| `attribution`, `license` | Retain credit and the link to the reuse terms. |

ALiF 2.0 retains the level examples from v1.0r1 as guidance. These descriptions are not scoring thresholds. The files contain no assessment items, individual results or pilot records.

## Try one import

1. Find **EVA.1** and follow its source link to [Output Assessment]({{ '/standard/components/eva/' | relative_url }}#eva-1).
2. Add a local task in a separate field. A tutor might check an AI comment against the work a student actually submitted. Record which evidence the reviewer should inspect.
3. Export the records again. Compare all 16 codes, their definitions, the 48 descriptions and the source links with the original. Preserve the edition when a new version arrives.

For an internal pilot review, keep learner records separate. Share only an anonymized task, the source edition, local changes, what evidence was available and what the team decided. A successful import says nothing about [conformance]({{ '/standard/conformance/' | relative_url }}).

## Attribution and reuse

Credit **ALiF Standard v2.0, Zary Lab**, link to the [Standard]({{ '/standard/' | relative_url }}) and the [CC BY-SA 4.0 license](https://creativecommons.org/licenses/by-sa/4.0/), and identify any changes. The files reorganize the published text into fields. The [architecture]({{ '/governance/architecture-document/' | relative_url }}#licensing) describes the naming rules and the scope of the license. Keep instrument permissions separate.
