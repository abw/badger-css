# Configuration Files

This directory contains configuration files used to generate the SCSS palette
configuration files for Badger CSS.

The [badger-css-palette.json](badger-css-palette.json) file contains the
palette data created by
[Badger Color](https://badgerpower.com/badger-color/).

The [export-palette-scss.yaml](export-palette-scss.yaml) file is the
configuration file used by
[@abw/badger-palette](https://github.com/abw/badger-palette) to export the
palette as SCSS into [../styles/color](../styles/color).  Run
`pnpm build:palette` to do that.
