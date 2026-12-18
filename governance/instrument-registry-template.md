---
layout: item
title: "Instrument Registry Template"
layer_label: "Governance infrastructure · Cross-cutting"
layer_key: gov
summary: "Record what an instrument measures, who can use it and which interpretations the evidence supports. A fictional entry shows how to state the limits."
status: current
status_label: "Current (v1.2)"
version: "v1.2, February 2026 · v2.0 in development"
audience: "Instrument developers, reviewers, adopters choosing instruments"
updated: "December 2026"
v2_note: "The next version of the template will identify self-report instruments. Under ALiF 2.0, these instruments must disclose that their results are not validated for decisions about individuals."
related:
  - {title: "Architecture Document", url: "/governance/architecture-document/"}
  - {title: "Endorsement tiers", url: "/governance/endorsement-tiers/"}
  - {title: "ALiF self-assessment questionnaire", url: "/instruments/alif-saq/"}
  - {title: "HP Readiness Survey", url: "/instruments/hp-readiness-survey/"}
---

## What it is for

Every instrument in the ALiF measurement ecosystem, whatever its endorsement tier, must have a registry entry on file with the core team or a designated ALiF Hub. Before choosing an instrument, compare the population, language and purpose in its record with your setting. Registration alone establishes neither endorsement nor validity.

## Choose a measure

Start with the question you need to answer. These summaries link to the current descriptions and evidence limits.

| Question | Resource | Limits |
|:---|:---|:---|
| Where do I feel confident or need practice? | [ALiF Self-Assessment Questionnaire]({{ '/instruments/alif-saq/' | relative_url }}) | Perceived skills. [Validation is under way]({{ '/research/saq-validation/' | relative_url }}). |
| What might make a team more ready to learn? | [Health professions survey]({{ '/instruments/hp-readiness-survey/' | relative_url }}) or [higher education assessment]({{ '/instruments/he-readiness-assessment/' | relative_url }}) | Referenced self-reports about readiness. Neither establishes performance. |
| How does work affect opportunities to learn? | [Maturity assessment]({{ '/instruments/old-maturity-assessment/' | relative_url }}) and [infrastructure and culture audit]({{ '/instruments/old-infrastructure-culture-audit/' | relative_url }}) | Both are in development. Use [learning commitments]({{ '/adoption/learning-conditions-template/' | relative_url }}) to document current provision. |

To see someone perform a task, inspect the work and the decisions behind it. The [practice cases]({{ '/programs/practice-cases/' | relative_url }}) illustrate how to give formative feedback. They provide no basis for certification or personnel decisions.

## What a registry entry records

| Section | Content |
|:---|:---|
| 1. Identification | Name, instrument version, Standard edition, developers, contact, endorsement tier and three-axis classification |
| 2. Construct coverage | What is measured, the theory behind it, and what it explicitly does not measure |
| 3. Component mapping | Direct, partial, indirect or no coverage for each component, with the relevant skill codes |
| 4. Population and use | Target population, roles, intended use, administration, time, consent, and for organization-level instruments the data owner and authorized respondent |
| 5. Validation status | Current stage, sample, supporting study or review, content validity index where available, limitations and next test |
| 6. Scoring and interpretation | Scoring method, output, supported interpretations, prohibited uses and any self-report disclosure |
| 7. Version history | Changes and their rationale |
| 8. Access and localization | Access model and license, languages and the validation status of each |
| 9. Key relationships | Links to other instruments and to the programs that use the instrument |

Always state known limitations. If a study has yet to be run, say so and leave numerical estimates unreported. Record who may access the evidence and how long it will be kept.

## Classification comes first

1. **Construct alignment.** Does the instrument address AI literacy directly, a complementary construct such as readiness, or an adjacent condition such as infrastructure?
2. **Assessment method.** Does it use self-report, observation, performance or mixed methods?
3. **Unit of analysis.** Does the result describe an individual, a team or an organization?

For an organization, identify the authorized respondent, institutional consent process and data owner. A team result cannot establish the skills of an individual member.

## Worked examples and the quick form

### Fictional entry for a local pilot

This example illustrates how to document an instrument before testing. It has no registration or endorsement.

| Field | Example entry |
|:---|:---|
| Identity | Handover review sheet v0.1, mapped to ALiF Standard v2.0. The simulation lead owns the sheet and handles questions. |
| Classification | Direct alignment / observation / team |
| Coverage | Partial Critical Evaluation (EVA.1). An observer records whether the team checks a claim against a fictional source. The other four components are outside scope. |
| Use | Volunteer teaching teams agree to a ten-minute [simulated handover]({{ '/programs/practice-cases/' | relative_url }}#simulated-handover) and a debrief. |
| Interpretation | A short description of the verification step guides the next lesson. No score, level assignment or individual comparison. |
| Evidence | Untested. No sample or reliability estimate. Two observers will independently review the same fictional exercise and discuss disagreements. |
| Access | First local version, English only. No translation tested. Educators keep anonymous notes until the debrief, then discard them. |

For a self-report example, review the [ALiF self-assessment questionnaire]({{ '/instruments/alif-saq/' | relative_url }}). Contrast its intended use with the [HP Readiness Survey]({{ '/instruments/hp-readiness-survey/' | relative_url }}). The shorter Quick Registry Form for the [ALiF Referenced tier]({{ '/governance/endorsement-tiers/' | relative_url }}) records self-declared alignment and receives a completeness check.

## Versions

Version 1.0 introduced the template with two classification axes. Version 1.1 strengthened validation guidance after expert panel review. Version 1.2 (February 2026) added the unit of analysis axis and ethical guidance for organization-level instruments.
