# Maintenance programme

A scheduled review runs about every five days, on the 1st, 6th, 11th, 16th, 21st and 26th of each month. It is one
bounded cycle that ends with a report. It does not have to change anything.

## The cycle

1. **Look for news.** Compare the public sources in the evidence register with `src/data/`: repositories, packages,
   merged pull requests, events, talks, articles and the profile README.
2. **Check the site.** Run `npm run check`. Then open the export in a browser at phone and desktop sizes, in both themes,
   with a keyboard, and with reduced motion. Run axe, and Lighthouse if it is available.
3. **Review as an editor, a designer and an engineer, one at a time.** Is anything untrue, out of date, repeated, hard to
   read, slow or broken?
4. **Decide.** Fix what is wrong. Improve one thing only if the improvement is clear. Do not change the site to show
   activity.
5. **Open at most one pull request.** If an earlier one from this programme is still open, update it and do not open another.
   Do not merge it.
6. **Report.**

If nothing needs to change, open no pull request and say:

> Maintenance cycle completed. No substantive changes were required.

## The report

Keep implemented, proposed and unverified work apart. Cover:

- new developments that were verified, and mistakes that were corrected
- visual, interaction and engineering improvements
- accessibility and performance results, with only the figures measured in this cycle
- the tests that were run, and any that were not
- outstanding issues, and claims waiting for Ibim
- a link to the pull request, and what to do next

## Needs approval first

A new visual direction, a new page, a dependency that ships to visitors, a change of hosting or domain, a new service, and
any text written as Ibim beyond a factual correction.
