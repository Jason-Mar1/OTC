# Count Once, Carry Through

*A Training-Free Framework for Numerically Aligned Text-to-Video Generation*

[Interactive project page](https://jason-mar1.github.io/OTC/) · [Project overview](https://jason-mar1.github.io/OTC/overview.html) · [Paper (PDF)](assets/paper/OTC.pdf)

[![Four kayaks in a generated white-water scene](assets/videos/kayaks_otc.jpg)](https://jason-mar1.github.io/OTC/)

Observe, Think, and Carry (OTC) uses the generator’s own attention to count objects in a draft anchor frame. It edits and recounts individual instances, then uses the anchor to guide video generation with frozen model weights.

The project site includes synchronized video comparisons, frame-by-frame count inspection, and benchmark tables. The paper reports average gains of 9.0 percentage points in counting accuracy and 6.6 points in adjacent-frame count agreement over the base configurations on CountBench across four backbones.

## Local preview

Run `python -m http.server 8000` in the repository root and open [the local project page](http://localhost:8000/). Both the promotional page and the full demo use the included media and fonts.
