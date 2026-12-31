# Komorebi Desktop

A collection of Japanese-inspired desktop widgets and animated village decorations for macOS and Übersicht.

![Komorebi desktop village](docs/desktop.png)

The `widgets` directory contains the live widget sources. The `foundation` directory contains the shared services and layout code.

Install Übersicht and Node.js, then copy the contents of `widgets` into `~/Library/Application Support/Übersicht/widgets` and copy `foundation` into `~/Library/Application Support/Übersicht/foundation`. Widget imports resolve the shared code relative to the widgets folder. The service-backed widgets invoke `node` through Übersicht's environment, so Node must be available on its PATH.

Widget state is stored locally and is not included in this repository.

Run the shared foundation tests with `cd foundation && npm test`.
