# Komorebi Desktop

A collection of Japanese-inspired desktop widgets and animated village decorations for macOS and Übersicht.

The `widgets` directory contains the live widget sources. The `foundation` directory contains the shared services and layout code.

The current source reflects a personal installation. Several widgets use absolute paths under `/Users/abhi/Library/Application Support/Komorebi/foundation` and a specific Node installation. Those paths need adjustment for another account or machine. Widget state is stored locally and is not included in this repository.

Run the shared foundation tests with `cd foundation && npm test`.
