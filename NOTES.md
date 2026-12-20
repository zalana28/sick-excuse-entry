# Build notes

- Bounty: `u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82`
  ("One Line: The Funniest Excuse for Calling in Sick").
- Checked the kit's `RULES.txt` / `competition.yaml`: program writes
  UTF-8 text of 1–160 characters to `/output/entry.txt`; an AI judge
  compares excuses pairwise on funniest / lands hardest / single-line
  form. The kit contained no starter code or LICENSE, so everything
  here was authored fresh.
- Angle: the immune system as a unionised workforce on strike. It is
  plainly a sick-day excuse, the image is instant, and the demands
  list escalates from soup and naps to the real prize — no meetings.
- First draft ended with negotiating from bed; tightened it to the
  demands list because the punchline lands cleaner at the end and
  the line got shorter.
- Final line (127 characters):

  Sorry, I can't come in — my immune system unionized and went on strike; its demands are soup, naps, and absolutely no meetings.

- `main.ts` is Node standard library only, creates `/output`
  recursively, and writes the line plus one trailing newline.
