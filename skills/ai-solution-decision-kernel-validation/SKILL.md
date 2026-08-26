---
name: ai-solution-decision-kernel-validation
description: Use when validating whether an AI solution workbench, decision workflow, or draft-review-delivery pipeline creates real workplace value before investing in a full Web product.
---

# Validate AI Solution Decision Workflows

Judge whether the AI workflow itself improves real solution work. A functioning interface, valid JSON, or output that an expert can manually repair is not product value.

## 1. Name the Product Decision

Before building an evaluation harness, write one sentence describing the decision the next experiment can change. Examples include whether a shared blueprint improves role-specific deliverables, or whether a review stage catches business-critical omissions better than an ordinary-model baseline.

Stop if the next call cannot change a product decision.

## 2. Establish a Fair Baseline

Compare the candidate workflow with how a competent user would naturally use a general model. Keep the model, source material, output opportunity, and evaluation target comparable.

Do not weaken the baseline with vague instructions while giving the candidate detailed task knowledge. When multiple good solution routes are possible, score non-negotiable facts, forbidden inventions, acceptable route space, and decision quality instead of enforcing one golden answer.

## 3. Separate the Evaluation Layers

Use each layer for its actual purpose:

1. **Local tests:** verify assembly, IDs, manifests, parsing, validation, auditing, and failure paths.
2. **Smoke:** make one real call for every new endpoint, tool mode, parameter combination, authentication path, or materially different model configuration.
3. **Development:** use visible representative cases to screen candidate mechanisms and diagnose failures.
4. **Validation or Holdout:** use unseen problem structures or material forms to support a general product claim.

A local test does not prove model reliability. A successful Smoke does not prove semantic value. Development does not prove generalization.

Start with `candidate condition × representative case × one run`. Repeat only a mechanism that shows a useful signal. If a simple and complex mechanism perform similarly, keep the simple one.

## 4. Test Real Solution Quality

Evaluate whether the workflow preserves evidence and improves decisions that people must act on:

- source facts versus inference, assumption, and unknown;
- genuinely different candidate routes and their trade-offs;
- actor, moment, decision, system entry, permissions, human control, and feedback;
- blockers attached to the next action they prevent;
- consistency across business, technical, and delivery outputs;
- expert editing, alignment, and rewriting required before a real discussion;
- cost, latency, empty output, truncation, and other operational failures.

For a blocker, record at least the blocked action, missing condition, impact, owner, required evidence, and current state.

## 5. Treat Output Syntax and Business Contracts Separately

Valid JSON is only an entry gate. It does not prove that the model returned the required business object.

- Keep scheduling identity, business identity, and call identity separate.
- Assert that the business ID in the input, manifest, output, and validator all agree.
- Detect Schema echo, examples, explanations, wrong objects, empty final content, and truncated output as distinct contract failures.
- Validate required fields, enums, forbidden extra fields, and business invariants locally.
- Preserve raw responses, final content, reasoning, usage, latency, model fingerprint, request hash, and error classification on both success and failure paths.

When a Prompt contains a complete JSON Schema and the API only guarantees a JSON object, the Schema itself can become a competing valid output. Prefer an instance skeleton or a request-level structured contract when supported, then validate the resulting business instance locally.

## 6. Freeze Before Paid Calls

Freeze the exact inputs, Prompt versions, scoring keys, call order, dependencies, model configuration, retry policy, usable-final-output requirement, and spend cap.

Check account balance as well as the experimental cap. A run can remain under its cap and still fail because the account cannot fund the next request.

Keep the first result. Diagnostic replay must be labeled separately and must not overwrite or complete a frozen comparison. If one pre-registered repair is allowed, report first-pass and repaired success separately.

For thinking models, verify that the configured output allowance leaves enough capacity for final user-visible content. Reasoning without a usable final answer is a product failure.

## 7. Use Hard Stop Rules

Pause the evaluation route when any of the following is true:

- all candidates fail the declared safety or semantic gate;
- the evaluation system creates more errors than the model behavior under study;
- runner, Schema, and manifest work dominates discussion of business-output quality;
- repeated compatibility fixes create new contract versions without new user-value evidence;
- a candidate only produces longer or more polished text without reducing real work;
- the next experiment has no named product decision.

Do not lower a frozen gate after seeing the results. Do not select “the least failing” mechanism when the protocol requires a passing candidate.

## 8. Leave Reusable Evidence

Every run, including a stopped run, should leave:

1. observed facts without overgeneralizing a small sample;
2. what was supported, unproven, or falsified;
3. the failure pattern, detection method, repair, and regression test;
4. the smallest reusable Prompt, validator, or checklist;
5. the next continue-or-stop gate and the evidence another call would purchase.

Promote a lesson into a shared Skill only after it is transferable beyond the originating case and has passed a relevant forward or regression test. AI may propose and test a Skill change, but publishing the change remains an explicit release decision.
