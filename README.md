# V. Narayan Kushwaha · Engineering portfolio

This repository serves [the portfolio](https://vnarayan18.github.io/) from the root of main. It includes six discipline pages, individual project pages, a coursework filter and the original project briefs.

The published HTML works without a build tool. To update the archive, edit _portfolio/projects.txt and run the following commands from the repository root.

    node _portfolio/build.mjs
    python3 _portfolio/check.py

Keep existing project slugs stable to preserve shared links. Each entry is one line with the fields listed at the top of the file. Use Coursework for the type to include a class project in the coursework filter. Template code and project connections are in _portfolio/build.mjs. The project briefs are in projects/pdf with matching sources in projects/tex.

Project photography comes from the [UB DRONES Lab’s VISTA page](https://droneslab.github.io/VISTA/) and the [RipeSense team submission](https://devpost.com/software/ripesense). The [RipeSense cutting layout](https://github.com/i-am-jillian/RipeSense/blob/main/src/ripesense_robot/cad/laser/preview.png) comes from the team repository. The study figures and lab photos come from project files and course reports.

Sparrow 450 includes drawings based on the model geometry and a separate OpenVSP figure. The payload sketch is a schematic. Other conceptual diagrams and process flows are defined in _portfolio/diagrams.mjs. The build checks for a visual on every project. Font licenses are in fonts.
