<!-- SIMPLE -->
# Fibonacci’s Rabbits: Where Do the New Pairs Come From?

*Animals in Science · 01 | Mathematical models*

Imagine raising rabbits with index cards on a table. Each card stands for one pair. You start with one card for a newborn pair and count the cards at the end of each month. No cards disappear, but a new card cannot produce another one right away. What will the count look like?

Leonardo of Pisa, better known as Fibonacci, posed a rabbit puzzle in *Liber Abaci*, first published in 1202. It was a **mathematical puzzle**, not a report from an actual rabbit colony. In the original story, the first pair has offspring during the first month. We will start with a modern classroom version in which the first pair is newborn. ([Leonardo of Pisa, 1202/2002](https://doi.org/10.1007/978-1-4613-0079-3); [Emory University, n.d.](https://math.oxford.emory.edu/site/math125/fibonacciRabbits/))

## Why doesn’t the count double every month?

The classroom version assumes that **you start with one newborn pair**, **no pairs die**, and **each pair has its first offspring at two months old, adding one new pair each month thereafter**. You have one pair at the start and still one after a month. At the ends of months two, three, and four, you have 2, 3, and 5 pairs. ([Emory University, n.d.](https://math.oxford.emory.edu/site/math125/fibonacciRabbits/))

Look at month four. The **three pairs** you had at the end of month three are still there. But only the **two pairs** already present at the end of month two are old enough to reproduce by the end of month four. That gives you **three existing pairs + two newborn pairs = five pairs**.

<figure class="article-figure">
  <img src="assets/fibonacci-rabbit-pairs.svg" width="520" height="180" loading="lazy" alt="Three solid boxes show the existing rabbit pairs and two dashed boxes show the newborn pairs, giving five pairs in all.">
  <figcaption>Figure 1. Counting five pairs at the end of month four. Each box stands for one pair. Solid borders mark existing pairs; dashed borders mark new pairs. Original illustration based on the classroom model from <a href="https://math.oxford.emory.edu/site/math125/fibonacciRabbits/">Emory University (n.d.)</a>, not observed data.</figcaption>
</figure>

**Your turn:** If there are five pairs at the end of month four, how many are there at the end of month five? **Eight.** The five existing pairs stay, and three pairs are born because three pairs were already around at the end of month three. The point is not to memorize 5, 8, 13. It is to see **why you need to look back two months to count the pairs that can reproduce this month**.

## Does the same number mean the same law in nature?

Not necessarily. The ratio of consecutive positive Fibonacci numbers approaches the golden ratio, about 1.618. That is a property of the sequence. Researchers who counted spirals in sunflower seed heads found counts that were Fibonacci numbers, counts that were not, and some heads with no definite count. The rabbit puzzle shows how rules generate numbers. The sunflower study reminds us that **whether such a pattern fits nature is a question for data**. ([Swinton et al., 2016](https://doi.org/10.1098/rsos.160091))

## References

- Emory University. (n.d.). *Fibonacci’s rabbits*. https://math.oxford.emory.edu/site/math125/fibonacciRabbits/
- Leonardo of Pisa. (2002). *Fibonacci’s Liber Abaci: A translation into modern English of Leonardo Pisano’s book of calculation* (L. E. Sigler, Trans.). Springer. https://doi.org/10.1007/978-1-4613-0079-3 (Original work published 1202)
- Swinton, J., Ochu, E., & The MSI Turing’s Sunflower Consortium. (2016). Novel Fibonacci and non-Fibonacci structure in the sunflower: Results of a citizen science experiment. *Royal Society Open Science, 3*(5), Article 160091. https://doi.org/10.1098/rsos.160091

<!-- PROFESSIONAL -->
# Fibonacci’s Rabbits: Where Do the New Pairs Come From?

*Animals in Science · 01 | Mathematical models*

The rabbit puzzle is a **discrete-time population model with delayed maturity**. It shows how a recurrence follows from assumptions; it does not estimate real rabbit reproduction.

## Existing pairs plus newborn pairs

Let <var>R</var><sub>m</sub> be the number of pairs after <var>m</var> months, starting with a single newborn pair. Under the classroom model, each pair produces one new pair at two months of age and once every month thereafter. No pair dies or leaves. There are no births in month one, so <var>R</var><sub>0</sub> = <var>R</var><sub>1</sub> = 1. The pairs present at the end of month <var>m</var> − 2 are exactly the pairs old enough to produce offspring by the end of month <var>m</var>. ([Emory University, n.d.](https://math.oxford.emory.edu/site/math125/fibonacciRabbits/))

> **<var>R</var><sub>m</sub> = <var>R</var><sub>m−1</sub> + <var>R</var><sub>m−2</sub>, for <var>m</var> ≥ 2.**
>
> This month’s total is last month’s surviving pairs plus this month’s newborn pairs.

<figure class="article-figure">
  <img src="assets/fibonacci-rabbit-pairs.svg" width="520" height="180" loading="lazy" alt="Three solid boxes represent the existing pairs R3, and two dashed boxes represent newborn pairs, equal in number to R2. The total R4 is five pairs.">
  <figcaption>Figure 1. The case <var>m</var> = 4. The solid boxes show <var>R</var><sub>3</sub> = 3, and the dashed boxes show the two new pairs, equal in number to <var>R</var><sub>2</sub>. Original illustration based on the classroom model from <a href="https://math.oxford.emory.edu/site/math125/fibonacciRabbits/">Emory University (n.d.)</a>.</figcaption>
</figure>

## One recurrence, two answers after a year

With the standard convention <var>F</var><sub>0</sub> = 0, <var>F</var><sub>1</sub> = 1, and <var>F</var><sub>n</sub> = <var>F</var><sub>n−1</sub> + <var>F</var><sub>n−2</sub>, the classroom model has <var>R</var><sub>m</sub> = <var>F</var><sub>m+1</sub> because its first counts are 1 and 1. It yields <var>F</var><sub>13</sub> = 233 pairs after 12 months. In chapter 12 of the original book, the founding pair produces offspring in the first month. Its counts start 1 and 2, giving <var>F</var><sub>14</sub> = 377 pairs after 12 months. **The initial conditions, not the recurrence, explain the difference.** ([Leonardo of Pisa, 1202/2002, chap. 12](https://doi.org/10.1007/978-1-4613-0079-3); [Phillips, 2013: Latin text and monthly counts](https://www.math.stonybrook.edu/~tony/archive/118s13/fibonacci.html))

The ratio of successive Fibonacci terms approaches the golden ratio. If the ratio converges to a positive value <var>r</var>, the recurrence implies <var>r</var> = 1 + 1/<var>r</var>, whose positive solution is (1 + √5)/2. That equation identifies the limit; it does not by itself prove convergence. The recurrence depends on the modeling assumptions: with mortality or variable numbers of offspring, the same two-term formula cannot simply be carried over.

## Sunflowers: Separating the model from the measurements

[Swinton et al. (2016)](https://doi.org/10.1098/rsos.160091) used citizen-collected sunflower seed heads and explicit criteria for counting clockwise and anticlockwise spiral families. In their most reliable subset, **565 of 768 spiral counts were Fibonacci numbers**. The denominator is **spiral counts, not individual sunflowers**. They also documented non-Fibonacci arrangements and heads for which no definite count could be assigned. Finding a Fibonacci number is an observation; explaining how the arrangement forms requires a growth model that can also be tested against the exceptions.

## References

- Emory University. (n.d.). *Fibonacci’s rabbits*. https://math.oxford.emory.edu/site/math125/fibonacciRabbits/
- Leonardo of Pisa. (2002). *Fibonacci’s Liber Abaci: A translation into modern English of Leonardo Pisano’s book of calculation* (L. E. Sigler, Trans.). Springer. https://doi.org/10.1007/978-1-4613-0079-3 (Original work published 1202)
- Phillips, T. (2013, March). *Fibonacci on rabbits*. Stony Brook University. https://www.math.stonybrook.edu/~tony/archive/118s13/fibonacci.html
- Swinton, J., Ochu, E., & The MSI Turing’s Sunflower Consortium. (2016). Novel Fibonacci and non-Fibonacci structure in the sunflower: Results of a citizen science experiment. *Royal Society Open Science, 3*(5), Article 160091. https://doi.org/10.1098/rsos.160091
