---
title: "Teaching a local 30B model to design SaaS screens"
date: "2026-12-20"
tags: ["AI", "UI Design", "Local Models", "OpenCode", "Claude Code"]
excerpt: "Muse Glimmer 1.5 30B runs on my own machine and writes decent code, but its screens looked like templates. I had Claude Code run 120 builds through OpenCode to find out what actually helps: ten public design skills, reference screenshots, and rounds of self-critique. Repetition helped most. Then I pointed out the things that still bothered me, and it took four rounds of measuring before the checkboxes lined up. Then I checked the colours: nothing passed my accessibility checks, not even Claude Opus."
---

I run Muse Glimmer 1.5 30B locally, through my own model manager and [OpenCode](https://opencode.ai). It's good at writing code. It's not good at design. Ask it for "the main screen of a hiring tool" and you get something that works, but looks like a template: rows of identical stat cards, emoji icons, gradients, and text that wraps or gets cut off.

I wanted to know whether that's fixable without changing the model. Not by telling it how to build each screen, but with the kind of help you can hand any model: a skill file, a prompt, some reference screenshots, a technique.

So I asked Claude Code to run the experiment. Glimmer did all the building, in OpenCode, from one-line briefs. Claude Code wrote the skills and prompts, took the screenshots, ran blind judging, and wrote it all up. It didn't touch the pages.

## Four made-up apps

Every build started from a one-line brief for a made-up product, plus the same short suffix: put it in a single `index.html`, design for 1440x900, use realistic data, make the main interactions work, don't ask questions.

- **Relay**, a shared support inbox
- **Tally**, a billing dashboard
- **Beacon**, an uptime and incident monitor
- **Shortlist**, a hiring tool

Here's Glimmer with just the brief, for the uptime monitor and the hiring tool:

![Beacon with just the brief: a dark dashboard packed with cards, badges and a chart](../../assets/glimmer-ui/uptime-00-baseline-1.jpg)

![Shortlist with just the brief: a kanban board with crowded cards](../../assets/glimmer-ui/hiring-00-baseline-2.jpg)

They work, and you can click around. The uptime monitor even looks the part at first glance. But both are crowded: everything gets a card, a badge or a colour, and the judges scored them 4.75 and 3.

## How the builds were scored

Each screenshot was scored blind by two Claude subagents, who saw them in opposite orders with no labels, against the same rubric: score 1 to 10 as a design lead deciding whether to ship it, and anything visibly broken (overlaps, clipped text, empty areas) caps it at 5. They agreed closely. They were never more than a point apart on any screen.

Two caveats. The judges are Claude models, so they may prefer Claude's taste. And scores from different judging rounds aren't comparable, so I only compare builds that were judged together.

## The big models, for comparison

To know what "good" looks like, I gave the same briefs to four bigger models, with no skill or help at all:

| Model | Average | Minutes per screen |
|---|---:|---:|
| DeepSeek V4.1 Flash 1214 | 8.5 | 25.2 |
| Claude Opus 5.5 | 8.4 | 5.5 |
| Claude Sonnet 5.5 | 7.9 | 2.6 |
| Gemini Neon | 7.6 | 8.6 |
| Glimmer, brief only | 4.1 | 10 |

That's the gap: about four points. Here's what that looks like.

DeepSeek's hiring tool was the best screen in the whole experiment, at 9. Photo avatars, a clear next step on every card, and a brand that looks like it belongs to a real company. Its one weakness was being slightly busy. It also took 27 minutes and 213,000 tokens to write it.

![DeepSeek V4.1 Flash, brief only: a hiring board with tinted columns, photo avatars and next steps on each card. Scored 9](../../assets/glimmer-ui/hiring-23-deepseek-plain-1.jpg)

DeepSeek's uptime monitor scored 8, with a big incident banner across the top:

![DeepSeek V4.1 Flash, brief only: an uptime monitor with a large incident hero. Scored 8](../../assets/glimmer-ui/uptime-23-deepseek-plain-1.jpg)

Opus did nearly as well in a fifth of the time. Its uptime monitor lines up every service on one timeline, so you can see where a failure started and how it spread. The judges called that "original" and gave it 8.5:

![Claude Opus 5.5, brief only: an uptime monitor with a shared service timeline. Scored 8.5](../../assets/glimmer-ui/uptime-21-claude-opus-plain-1.jpg)

![Claude Opus 5.5, brief only: a hiring board with highlighted next actions. Scored 8.25](../../assets/glimmer-ui/hiring-21-claude-opus-plain-1.jpg)

Sonnet was the fastest by a long way, at under three minutes a screen, and its uptime monitor matched Opus at 8.5:

![Claude Sonnet 5.5, brief only: a dense, disciplined incident triage screen. Scored 8.5](../../assets/glimmer-ui/uptime-20-claude-sonnet-plain-1.jpg)

Gemini Neon was solid but let text get cut off on nearly every card:

![Gemini Neon, brief only: a hiring board with colour-coded status strips and truncated text. Scored 7.5](../../assets/glimmer-ui/hiring-22-gemini-neon-plain-1.jpg)

None of these had any help. That's the bar.

## Round one: 13 ways to instruct it

The first round tried 13 setups on the inbox and the billing dashboard. A plain brief. A list of adjectives like "premium" and "polished". Plan first, then build. A self-critique pass. A component kit. Anthropic's frontend-design skill, and a few others. Reference screenshots of Attio, Linear and Vercel. And a skill Claude wrote for this test, called **saas-ui**.

saas-ui won that round, 7.5 against 4.25 for the plain brief. The difference with the other skills is that it's full of rules you can check: four text sizes for the whole app, weights 400, 500 and 600 only, control heights of 28 or 32px, one filled button per view, numbers right-aligned with tabular figures. And a ban list you can search the code for: `linear-gradient`, `backdrop-filter`, emoji icons, a coloured stripe down the side of a card, a row of four identical stat cards when a table would do.

Here's the brief on its own for both apps. The inbox is deep and believable but crowded, with a button running into the customer card. The billing chart's bars cover their own axis labels, next to a big empty area.

![Relay, brief only: a crowded support inbox. Scored 5.25](../../assets/glimmer-ui/inbox-00-baseline.jpg)

![Tally, brief only: bars covering axis labels beside an empty area. Scored 3.25](../../assets/glimmer-ui/billing-00-baseline.jpg)

Adjectives did almost nothing. "Make it premium" averaged 4.9. It made the billing dashboard look a bit nicer, but the chart's fill didn't follow its own line:

![Tally with "make it premium": nicer, but the chart fill does not follow the line. Scored 5.75](../../assets/glimmer-ui/billing-01-adjectives.jpg)

Planning first made it worse, at 3.6. Glimmer wrote a thoughtful design plan, then a fresh session built something where the numbers spilled through card borders:

![Tally with plan first: figures spilling through card borders and colliding columns. Scored 3](../../assets/glimmer-ui/billing-06-plan-first.jpg)

A component kit, a set of ready-made CSS classes to use, was the worst single screen of the round. A button sat on top of the alert text and the avatars overlapped:

![Tally with a component kit: a button covering the alert, overlapping avatars. Scored 2.5](../../assets/glimmer-ui/billing-08-kit.jpg)

Reference screenshots on their own did well on the inbox, with a calm four-pane layout:

![Relay with reference screenshots only: a calm four-pane inbox. Scored 7.25](../../assets/glimmer-ui/inbox-09-references.jpg)

And Anthropic's frontend-design skill gave it real character, with distinctive type and a green palette, but headers and buttons wrapped untidily:

![Relay with the frontend-design skill: distinctive type, untidy wrapping. Scored 6](../../assets/glimmer-ui/inbox-02-frontend-design.jpg)

saas-ui's best was the billing dashboard, at 8.5. Figures, the failed payment queue and the payment detail all fit on one calm screen:

![Tally with the saas-ui skill: a calm, cohesive billing screen. Scored 8.5](../../assets/glimmer-ui/billing-05-saas-skill.jpg)

But this round was where I first saw how inconsistent Glimmer is. The same skill plus references scored 8.5 on billing and 2.25 on the inbox, where tags sat on top of the customer's name in nearly every row:

![Relay with saas-ui and references: tags overlapping customer names. Scored 2.25](../../assets/glimmer-ui/inbox-10-skill-refs.jpg)

One build of each wasn't going to be enough.

## Round two: ten public skills

When I looked at that first table I didn't believe two skills was enough to say anything. There are a lot of UI/UX skills out there. So round two took ten of them and gave each one the same two apps, twice each:

| Skill | Average |
|---|---:|
| None, just reference screenshots | 5.7 |
| [oxfords](https://github.com/arhamhi/oxfords) | 5.6 |
| saas-ui | 5.5 |
| [hallmark](https://github.com/Nutlope/hallmark) | 5.5 |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 5.4 |
| impeccable | 5.0 |
| frontend-design (Anthropic) | 4.9 |
| [DESIGN.md, Linear style](https://github.com/VoltAgent/awesome-design-md) | 4.8 |
| None, just the brief | 4.6 |
| [interface-design](https://github.com/Dammyjay93/interface-design) | 4.6 |
| [flawless-ui-ux](https://github.com/smokeeaasd/flawless-ui-ux) | 4.3 |
| taste-skill | 4.0 |

None of them fixed it. The best skill on its own was about a point better than nothing, and the worst was slightly worse. They were also inconsistent: saas-ui scored 7.75 on one uptime monitor and 3 on a hiring tool.

Here's one screen from each, so you can see how different they are. The reference screenshots alone, with no skill, gave the most consistent results:

![References only: an orderly uptime overview. Scored 6.75](../../assets/glimmer-ui/uptime-09-references-2.jpg)

oxfords, the best skill, made a clean board, though a heavy teal banner dominated it:

![oxfords: a clean hiring board with a heavy teal banner. Scored 6.75](../../assets/glimmer-ui/hiring-33-oxfords-2.jpg)

saas-ui was all over the place. One uptime monitor scored 7, and a hiring board from the same skill scored 2.5, with the right quarter of the screen empty and the Offer column cut off:

![saas-ui: a focused incident queue. Scored 7](../../assets/glimmer-ui/uptime-05-saas-skill-2.jpg)

![saas-ui: a hiring board with the right quarter blank. Scored 2.5](../../assets/glimmer-ui/hiring-05-saas-skill-2.jpg)

hallmark gave it a cohesive cream and mint look, but an oversized header pushed everything down:

![hallmark: cream and mint, with an oversized header. Scored 5](../../assets/glimmer-ui/hiring-31-hallmark-1.jpg)

ui-ux-pro-max made a clean table, but the rows were so tall only four candidates fitted on screen:

![ui-ux-pro-max: a clean table showing only four candidates. Scored 6](../../assets/glimmer-ui/hiring-30-ui-ux-pro-max-1.jpg)

impeccable had the most original idea of the round, drawing the services as a transit map. The labels collided with the lines, though, and the bottom was cut off:

![impeccable: services drawn as a transit map, labels colliding. Scored 4.5](../../assets/glimmer-ui/uptime-03-impeccable-2.jpg)

frontend-design kept its strong identity, green and amber this time, with busy colour coding:

![frontend-design: a green and amber hiring board. Scored 6](../../assets/glimmer-ui/hiring-02-frontend-design-2.jpg)

The Linear-style DESIGN.md made a restrained dark theme, then printed raw `true` values on the cards and cut off the last column:

![DESIGN.md Linear style: dark cards with raw true values. Scored 4](../../assets/glimmer-ui/hiring-35-design-md-linear-1.jpg)

interface-design went for editorial serif type, with every avatar's initials misplaced:

![interface-design: editorial type, misplaced avatar initials. Scored 4.5](../../assets/glimmer-ui/hiring-32-interface-design-2.jpg)

flawless-ui-ux made the worst screen of the round, with giant pipeline bars spilling over the banner:

![flawless-ui-ux: giant pipeline bars spilling over the banner. Scored 2](../../assets/glimmer-ui/hiring-34-flawless-1.jpg)

And taste-skill tried an ambitious three-pane layout, then cut the latency chart off halfway:

![taste-skill: a three-pane layout with the chart cut off. Scored 3.5](../../assets/glimmer-ui/uptime-04-taste-2.jpg)

Every skill produced at least one decent screen and at least one broken one. What none of them did was stop Glimmer breaking its own layout.

Before running them, Claude read through each skill's scripts. Hallmark ships an installer that can edit Claude Code's settings and an image generator that calls a paid API, so those were taken out of the test copy. Two other skills were skipped, one because it checks online for updates, the other because it's mostly about animation.

## What actually helped: looking at its own work

The thing all the skills have in common is that the model reads them once, writes the page, and never looks at it. So the next round added a process around the skill:

1. **References.** Before building, Glimmer opens three screenshots (Attio, Linear and Vercel) and writes down what makes them look professional: text sizes, row heights, spacing, where colour is used and where it isn't. It's told not to copy their branding or layout.
2. **A screenshot script.** A small Playwright script that screenshots the page and prints the faults it can measure: text that's cut off, low contrast, the page scrolling sideways, JavaScript errors.
3. **Critique rounds.** In a fresh session, Glimmer runs the script, opens the screenshot, and plays a demanding design lead who didn't build it. It lists the six worst problems it can see, fixes them, screenshots again and checks the fixes worked.

| Setup | Average |
|---|---:|
| saas-ui + references + 4 critique rounds | **7.0** |
| saas-ui + references + 2 critique rounds | 6.3 |
| oxfords + references + 2 critique rounds | 5.9 |
| ui-ux-pro-max + references + 2 critique rounds | 5.8 |
| No skill + references + 2 critique rounds | 5.4 |
| hallmark + references + 2 critique rounds | 5.1 |
| saas-ui only | 4.9 |
| Brief only | 4.1 |

The process mattered more than the skill. With no skill at all, references and two critique rounds took Glimmer from 4.1 to 5.4. And more rounds kept helping: the same four builds averaged 6.0 after two rounds and 7.0 after four. Three got better and one slipped slightly. It was more consistent too. The four-round setup never scored below 6.75, where saas-ui on its own went as low as 2.5.

It's close to Gemini Neon now, and still behind Opus and DeepSeek. It's also slow: about 27 minutes a screen, 109 model calls, 86,000 tokens written and 4 million read. That's fine for a model running on my own hardware, where the tokens don't cost anything.

Two critique rounds already fixed the broken layouts. Here are the other skills with the same process. oxfords:

![oxfords with references and 2 critique rounds: a teal responding-now card. Scored 6](../../assets/glimmer-ui/uptime-40-oxfords-full-2.jpg)

ui-ux-pro-max, now with a sensible row height:

![ui-ux-pro-max with references and 2 critique rounds: an airy table. Scored 6.25](../../assets/glimmer-ui/hiring-42-uupm-full-1.jpg)

No skill at all, just references and critique. This one scored 7, better than most skills managed:

![No skill, references and 2 critique rounds: a polished, balanced board. Scored 7](../../assets/glimmer-ui/hiring-43-noskill-full-1.jpg)

hallmark kept its look and lost most of the breakage:

![hallmark with references and 2 critique rounds: restrained dark styling. Scored 6.25](../../assets/glimmer-ui/uptime-41-hallmark-full-2.jpg)

saas-ui with two rounds made the first table-and-detail layout I'd have happily used:

![saas-ui with references and 2 critique rounds: a calm table and detail panel. Scored 7.5](../../assets/glimmer-ui/hiring-11-skill-refs-critique-1.jpg)

Four rounds made its uptime monitors consistent too:

![saas-ui with references and 4 critique rounds: an incident-first uptime monitor. Scored 7](../../assets/glimmer-ui/uptime-44-saas-full-4crit-2.jpg)

This is the build that surprised me most:

![Shortlist from the four-round setup: a clean table of candidates with a detail panel on the right](../../assets/glimmer-ui/hiring-44-saas-full-4crit-2.jpg)

That's Glimmer, running locally, with nobody touching the page. After two critique rounds it scored 5, partly because the Offer tab was cut off. After four it scored 7.25.

## Then I looked closer

I liked that page a lot. But when I opened it in my browser, a few things bothered me straight away.

![Before: the row checkboxes sit 4px left of the select-all checkbox and out of line with the search box](../../assets/glimmer-ui/align-before.png)

**The checkboxes didn't line up.** The row checkboxes sat to the left of the select-all box above them, and neither lined up with the search box or the tabs. When Claude measured it, the header cells had 10px of padding, the body cells 8px and the checkbox cells 6px, so every column was slightly off, not just the checkboxes. They also sat about 2px too high in each row.

**There was no dark mode.** I want every UI to have light and dark themes, follow the system setting, and have an option to override it.

**The sidebar items touched.** A hovered item ran straight into the selected one under it. There should be a subtle gap.

None of the judges had mentioned any of this. They gave that page 7.25.

### Rules aren't enough

Claude added all three to the skill as rules, and to the screenshot script as measurements. Then Glimmer fixed the page in two critique rounds, and the script reported everything as fixed.

It wasn't. I sent a screenshot back with an arrow on it: the avatars, the "Candidate" header, the tabs and the title still started at slightly different points. Claude had read "alignment" as each column against its own header. What I meant was the whole screen: things stacked on top of each other should start on exactly the same line, or clearly apart.

So the rule became: pick a few vertical lines for each panel before writing any CSS, and put everything on them. And the script got a check for near-misses, anything stacked within a few pixels of something above it that starts 2 to 10px away. The first version of that check was hopeless. It flagged an icon inside a button as misaligned with the button, and a header bar with a bottom border hid everything inside it. It took four goes to get it to list only real problems.

Next pass: better, but I could still see the checkboxes weren't lined up with the "All" tab or the search box. The checker said they were. It was measuring boxes, and the box of the tab strip did start at the same x as the checkboxes. But in dark mode that strip's background is nearly invisible, so the edge you actually see is the "All" pill inside it, 2px further in. The checker now judges by what's visible: a faint background doesn't count as an edge, and anything more than half a pixel off counts.

I was also using Firefox, and Claude's screenshots came from Chromium. Native checkboxes are drawn differently in each, so a native checkbox can't line up exactly in both. The skill now says to draw checkboxes with CSS.

And my window was about 1,200px wide, not the 1,440 everything had been designed for. At that width the "Add candidate" button was cut off, a column had vanished, and once Glimmer fixed those, it squashed two buttons to 19px tall to make room. Each of those became a check as well.

### Four passes

| Pass | What the script checked | Minutes |
|---|---|---:|
| 1 | Each column lines up with its header, dark mode, menu gaps | 10.9 |
| 2 | Anything stacked that nearly lines up, across the whole screen | 13.4 |
| 3 | Visible edges, a 1,200px screenshot, cut-off items, off-centre labels, broken shadows | 19.4 |
| 4 | Buttons squashed below their normal height | 4.9 |

![After: title, search box, tabs and every checkbox start on one line](../../assets/glimmer-ui/align-after.png)

![Before: sidebar items touching each other](../../assets/glimmer-ui/nav-before.png)

![After: a 2px gap between sidebar items](../../assets/glimmer-ui/nav-after.png)

Here's the finished page in both themes:

![The finished Shortlist page in light mode](../../assets/glimmer-ui/final-desktop.jpg)

![The finished Shortlist page in dark mode](../../assets/glimmer-ui/final-dark.jpg)

The theme follows the system setting, and an Appearance menu in the sidebar overrides it. Claude tested all three options from both system settings, and the choice survives a reload. Every colour is a token with a light and a dark value:

```css
:root { color-scheme: light dark; --bg-app: light-dark(#f5f7f6, #111313); }
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }
```

One thing that caught it out: `light-dark()` only takes colours. Glimmer used it for a whole `box-shadow`, which made the shadow invalid, so every menu and dialog lost its shadow without anything looking broken in the screenshot. The skill now says to make the shadow colour the token, and the script checks shadow tokens actually work.

## Do the new rules work from scratch?

Fixing one page by pointing at things is one thing. So Glimmer built four new screens with the final skill, script and four critique rounds. All four came out with no near-misses at 1,440 or 1,200px, nothing cut off or squashed, working light and dark themes, and no low contrast in either.

![A new hiring tool built with the final rules](../../assets/glimmer-ui/v4-hiring-1.jpg)

![A new uptime monitor built with the final rules, in dark mode](../../assets/glimmer-ui/v4-uptime-2-dark.jpg)

Then they went through blind judging again, alongside the earlier best setup and the two best big models:

| Setup | Average | Minutes per screen |
|---|---:|---:|
| Glimmer, saas-ui with my notes + references + 4 rounds | 6.3 | 35.6 |
| Glimmer, saas-ui + references + 4 rounds (before my notes) | 6.8 | 27.2 |
| Claude Opus 5.5, brief only | 6.6 | 5.5 |
| DeepSeek V4.1 Flash 1214, brief only | 6.8 | 25.2 |

The judges scored the new builds about half a point lower. That's within the noise with four builds each, and the judges only saw light screenshots at 1,440px, so they never saw the dark theme or the narrower width, which is where most of the new work went. But they also didn't reward the alignment, and they marked the new hiring screens down for looking generic and for wrapped sidebar labels.

I think that says more about the judges than about the pages. They'd already given 7.25 to a page with misaligned checkboxes and no dark mode. A model looking at a screenshot catches crowding, broken layouts and template looks. It doesn't catch a checkbox 2px off. Neither did Glimmer, looking at its own screenshots, until something measured it and told it.

## Then the colours

I'd fixed alignment, dark mode and spacing, so I opened the new hiring page again. The grey text on the highlighted row looked too faint, and the green row behind it too dark. I asked Claude whether it actually passed accessibility standards.

Technically, the text did. The faintest was 4.8:1 against the green tint, and WCAG AA asks for 4.5:1. But the controls failed outright. WCAG asks for 3:1 on anything you interact with, and the checkbox borders were 1.4:1, the search box and dropdowns 1.5:1, the empty pipeline steps 1.6:1. My script had only been looking for text under 4.5:1, so it had called the page fine.

Passing by 0.3 isn't good enough for me, and neither is "the text is fine but you can't see the checkboxes". So the skill got an accessibility section, and the script got five more checks, run in both themes:

- Text 13px or smaller has to reach 7:1 on whatever it sits on, including highlighted rows. That's stricter than WCAG AA, which asks for 4.5:1. Larger text needs 4.5:1.
- Highlighted rows stay pale. No strong tint behind text. Selection is shown with a 2px accent bar on the left or the ticked checkbox.
- Every control's edge reaches 3:1, including unticked checkboxes, progress fills and empty step markers.
- Every keyboard stop shows a visible focus ring.
- A full WCAG 2.2 AA scan with [axe-core](https://github.com/dequelabs/axe-core).

Then Claude ran the same checks on everything else. Nothing passed, including the big models:

| Setup | Small text under 7:1 | WCAG AA contrast failures | Controls under 3:1 |
|---|---:|---:|---:|
| Claude Opus 5.5 | 71, 54 | 0 | 2, 5 |
| Claude Sonnet 5.5 | 114, 78 | 10 | 4, 2 |
| DeepSeek V4.1 Flash | 109, 70 | 64 | 1, 169 |
| Gemini Neon | 121, 115 | 125 | 7, 1 |
| Glimmer, before my notes | 140, 101 | 0 | 3, 4 |
| Glimmer, after my notes | 110, 97, 99, 55 | 0 | 30, 34, 7, 18 |

Each figure is one screen, in light mode. The WCAG column is axe-core's own contrast test, totalled across both screens. Only Opus and Glimmer passed it, and only Opus came close on the controls. Light grey text is everywhere. It's what makes a screen look "clean" in a screenshot.

### Four new screens, accessible from the start

I didn't want Glimmer patching old pages. If the rules work, they should work from a blank page. So it built four new screens from scratch with the accessibility rules, the references and four critique rounds.

All four finished with zero failures on every check, in light and dark, at 1,440 and 1,200px. They took between 30 and 59 minutes each.

![An accessible hiring tool: dark grey secondary text, visible checkbox borders and a pale highlighted row with an accent bar](../../assets/glimmer-ui/v5-hiring-1.jpg)

![An accessible uptime monitor with a step chart, a services table and a detail panel](../../assets/glimmer-ui/v5-uptime-1.jpg)

![An accessible uptime monitor in dark mode](../../assets/glimmer-ui/v5-uptime-2-dark.jpg)

The text is noticeably darker, the checkboxes and inputs have edges you can actually see, and the selected row is pale with a bar down its left side instead of a coloured fill.

Then blind judging again, with fresh judges, against the earlier builds and the big models:

| Setup | Uptime | Hiring | Average |
|---|---|---|---:|
| Glimmer, with accessibility rules | 6.5, 5.6 | 5, 4.9 | 5.5 |
| Glimmer, with my layout notes | 6.4, 6 | 6.75, 6.25 | 6.3 |
| Glimmer, before my notes | 7.4, 7 | 6.75, 6.75 | 7.0 |
| Claude Opus 5.5, brief only | 7.75 | 6.5 | 7.1 |
| DeepSeek V4.1 Flash, brief only | 5 | 8.25 | 6.6 |

The accessible builds scored lowest, and I think that's worth being honest about. The judges didn't object to the colours. They marked them down for layout: the hiring table truncating every next step, a stage stepper wrapping onto two rows, a "New monitor" button jammed against the side panel. Here's the one with the wrapped stepper, on the right:

![An accessible hiring tool where the stage stepper in the side panel wraps onto two rows](../../assets/glimmer-ui/v5-hiring-2.jpg)

Glimmer spent its critique rounds driving the accessibility numbers to zero. The script can't see a wrapped stepper or truncated text in a wide column, so nothing pushed it to fix those. Every time I've added a check, Glimmer has fixed exactly what the check measures and not much else. That's the pattern of this whole experiment.

## What I took from it

- **Skills on their own barely help a small model.** I tried ten. The best was about a point better than nothing.
- **Make it look at its own work, repeatedly.** References plus critique rounds made the biggest difference, and four rounds beat two. Each round runs in a fresh session, so it comes to the page without remembering why it made each choice.
- **Measure what you care about.** Glimmer's critiques only fixed alignment once a script told it which two things were how many pixels apart. "Make it aligned" in a skill wasn't enough, and neither was a screenshot.
- **Check at the width people actually use.** Everything was designed at 1,440px, and the first thing I did was open it at 1,200.
- **Don't trust a checker you haven't checked.** Mine said "aligned" twice when I could see it wasn't, and called a page with invisible checkboxes "no low contrast".
- **Accessibility isn't free, even for the big models.** None of them passed my checks. Glimmer did, once it was measured, but the effort came out of layout polish.

The whole setup is a skill file, two prompts, and three small scripts: the screenshot script, the alignment checker and the accessibility checks. Glimmer did every bit of the design and code. The prompt for the hiring page was one line.

It takes 30 to 60 minutes a screen. For a model running on my own machine, I'm fine with that.
