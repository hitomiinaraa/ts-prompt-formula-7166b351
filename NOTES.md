# Notes on the one-shot TypeScript prompt formula

A single prompt only earns its keep when it carries the whole job inside it.
That is what this formula tries to do: give the model a sharp role, a tight
brief, and nowhere to hide from its own output.

The role matters first. A vague assistant drifts; a named expert with a
concrete deliverable stays on task. The role should name the craft, the
audience, and the shape of the answer, so the model knows what good looks
like before it writes a word.

Constraints come second, and they must be non-negotiable. Limits on length,
on libraries, on style, and on what the code may not do are what turn a
rambling draft into something shippable. Soft suggestions get ignored; hard
rules get followed. Every constraint in the formula earns its place by
removing a class of failure I have actually seen.

Third, the prompt must demand self-verification. Asking the model to run
the code, read the error, and fix it before answering is worth more than
any amount of extra instruction. A formula that asks for proof of shipped
work — a test run, a build log, a before-and-after — beats one that accepts
a confident claim at face value.

Finally, placeholders keep the formula alive. Fixed text rots the moment
the task changes; well-named slots for the goal, the stack, and the
acceptance checks let the same skeleton serve a new project without a
rewrite. The formula is a frame, not a finished picture.

What would weaken it: hedging language, optional steps, or a verification
section the model can skip. Proof beats promises because a passing test
run is a fact and a claim of correctness is only a sentence.
