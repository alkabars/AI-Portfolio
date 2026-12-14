# Complex Systems Simulator

AI-assisted educational prototype. Deterministic synchronous irreversible fractional-threshold activation on ring, hub and modular undirected graphs. All have 30 nodes in the UI but different degree distributions; seeds are consecutive IDs starting at zero. No isolated inactive node activates. Convergence occurs within N minus initial active nodes changing rounds.

[Application](../docs/complex-systems/index.html). Run `node complex-systems/tests.mjs`. 31 core assertions passed in the development JavaScript environment; standalone test invocation and browser interaction not verified there. Independent review and reproduction pending.

Extend by controlling degree distribution and seed placement. Not a model of neural plasticity or human behaviour. Inspired by [Watts 2002](https://doi.org/10.1073/pnas.082090499), not a reproduction.
