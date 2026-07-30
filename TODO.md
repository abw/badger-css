# TODO

## Utilities

* should radius use em not rem?

## Forms

* change form focus box-shadow to outline? (does that handle corner radius?)

## Dark Mode

When using SSR there are problems with setting a dark mode using the current
approach of adding a [data-theme=dark] property to an outer container.  The
problem is that the initial server rendering doesn't have access to the browser
media preferences, local storage, or any other mechanism by which it can
determine the user's preference.  The component responsible for setting the
theme (e.g. react-night-and-day) can kick in on the client, but then there's
an annoying flash from light mode to dark mode.  It also has to be done carefully
to avoid triggering hydration errors.

It would be nice if the end user could simply set the relevant SCSS variable
like so:

    $dark-theme:  '@media (prefers-color-scheme: dark)';

Alas, this doesn't work because SASS can't handle the interpolation of the
`@media` part.

One approach would be to double up all the dark definitions.

    #{$dark-theme} {
      table {
        ...
      }
    }
    @media (prefers-colors-scheme: dark) {
      table {
        ...
      }
    }

To avoid duplication in the source, a mixin could be used.

    @mixin dark-table() {
      table {
        ...
      }
    }

    #{$dark-theme} {
        @include dark-table();
    }
    @media (prefers-colors-scheme: dark) {
        @include dark-table();
    }

However, this doesn't avoid the duplication in the generated CSS.  For many
of the components, the definitions for dark mode are limited so it probably
wouldn't be an issue.  But for things like `utilities/color.scss` there is
already a lot of duplicate to add the dark mode for each color stop.  I really
don't want to double it up.

Another approach might be to define both light (default) and dark colours in
the same definition.

    .thing {
        --color:                 var(--color-45);
        --dark-color:            var(--color-55);
        --background-color:      var(--color-90);
        --dark-background-color: var(--color-10);
    }

Then the dark theme rules would switch the colors over.

    #{$dark-theme} {
        --color: var(--dark-color);
        --background-color: var(--dark-background-color);
    }
    @media (prefers-colors-scheme: dark) {
        --color: var(--dark-color);
        --background-color: var(--dark-background-color);
    }

There's still some duplication, but this could work well for things like
the basic colors.  A dozen or so variable would cover most cases: `--color`,
`--background-color`, `--border-color`, `--heading-color`, and so on.

However, in `forms/config.scss` there are around 85 color definitions that
are re-defined for the dark theme.