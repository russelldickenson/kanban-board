# Kanban Board

A simple, lightweight, browser-based Kanban board application for organizing tasks and workflows.
All data is stored locally in your browser.

## Features

Board management:

- Drag and drop cards from one column to another
- Reorder cards in a column by drag and drop
- Collapse a column to "hide" it
- Edit the column headings to suit your needs
- Choose from light and dark themes

Support for Markdown-style content formatting in cards:

- Bold text (`**bold**`)
- Bullet points (`-`)
- Links (raw URLs and `[link text](URL)` style)

## Data storage

This kanban board stores all notes and settings in your browser's local storage. Your data will be
lost if you clear your browser's storage or use private browsing mode.

## Getting started

Open the `kanban_board.html` file in your web browser. The board will load with four default
columns: To Do, In Progress, Review, and Done. You can
[change each of the columns' titles](#change-column-title).

> [!important]
> To have multiple kanban boards in the same browser, append `?board=<name>` to the URL. For
> example, to have both a "personal" board, append `?board=personal` to the URL. All content of the
> `personal` board will be stored in its own browser "space", separate to all other boards. Repeat
> this and append `?board=work` to also have a "work" board.

## Using cards

### Create a card

Select "Add card" (`+`) to create a card.

**or**

Press `Command/Control` + `.`.

### Edit a card

1. Click on any card content to start editing.
2. When done, click outside the card or press `Command/Control` + `Enter/Return`.

The card's content is saved automatically.

### Delete a card

1. Hover over a card.
2. Click the red **×** button that appears in the top-right corner.
3. Confirm deletion in the popup dialog.

### Move a card

Click and drag a card to move it between columns or reorder within a column.

## Working with columns

### Reorder cards within a column

Drag and drop cards in a column to reorder them.

### Collapse a column

Click the downward chevron in any column header to collapse/expand that column. Collapsed columns
show only the heading, allowing more room for the other columns.

### Change column title

1. Double click on any column title to edit it directly.
2. Type your new title.
3. Press **Enter** to save the new title.

## Settings

- Export the board's data to a JSON file.
- Import the board's data from a JSON file.
- Reset the board to the default (all cards are deleted and all columns' headings are reset to the
  defaults).

## Changelog

### 2.0.2

- Change styling of "New card" button.
- Fixed "cards per column" counts which were not being updated when a card was created.

### 2.0.1

- Added export/import/reset features.

### 2.0.0

- Completely rewritten from scratch using Google Gemini.
- Removed features:
  - Support for checkboxes, italics
  - Export and import

### 1.0.9

- Added handling of URL-based storage keys using the query parameter. To have both
  personal and work kanban boards, append `?board=<name>` to the URL. For example, for a personal
  board, append `?board=personal` and for a work board append `?board=work`.

### 1.0.8

- Added automatic addition of a new checkbox or bullet point when you press enter/return and the
  current line has a checkbox or bullet point.

### 1.0.7

- Add setting to strikethrough text of selected checkboxes.

### 1.0.6

- Fixed data corruption which resulted in card data being loaded into a column's title.
- Added a version number to the settings modal (and the source code).
- Changed localStorage key to a variable, making it easier to copy the kanban board and use
  multiple copies in the same browser.
- Edited and updated the README to note the above changes.

### 1.0.5

- Fixed some color choices so that elements are clearly visible in both light and dark modes.
- A new card is now blank when it is created. Previously the text "New card" was added.

### 1.0.4

- Added dark mode.

### 1.0.3

- Added option to directly edit the board's title (previously required going into Settings).

### 1.0.2

- Added keyboard shortcut:
  - `Command/Control`+`.` - New card

### 1.0.1

- Added export and import feature.

### 1.0.0

- Initial release.

## Troubleshooting

### A card's text has been loaded as a column heading

Fixed in version ### 1.0.5.

This occurred because of data corruption, causing card data to be mixed up with a column title.

### My data disappeared

- Check if you're using private/incognito mode (data isn't persisted)
- Check if browser storage was recently cleared
- Restore from a previously exported backup file

### Import isn't working

- Ensure the file is in JSON format and was exported from this application
- Check that the file isn't corrupted or manually edited incorrectly
- Try exporting your current board first to see the expected format

### Cards or columns aren't displaying correctly

- Try refreshing the page
- Check browser console for any JavaScript errors
- Ensure you're using a modern, updated browser

## Privacy

All data remains on your device. Nothing is sent to external servers. The application runs entirely in your browser.

## Contributing

Contributions to the project are welcome though there's no guarantee they'll be accepted.

## Acknowledgment

This application was created by using Claude (Claude Sonnet 4) from Anthropic.

## License

This application is licensed under the [GPL v3 license](https://www.gnu.org/licenses/gpl-3.0.en.html).
