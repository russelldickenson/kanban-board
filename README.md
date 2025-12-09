# Kanban Board

A lightweight, browser-based Kanban board application for organizing tasks and workflows. All data is stored locally in your browser.

## Features

Board management:

- Drag and drop cards from one column to another
- Reorder cards in a column by drag and drop
- Collapse a column to "hide" it
- Edit the titles of the board and its columns to suit your needs
- Choose from light, dark, and system themes

Card content:

- Markdown formatting support (bold, italic, code, links)
- Interactive checkboxes for task lists

Data management:

- Export/import functionality for backups and sharing

## Data storage

This Kanban board stores all notes and settings in your browser's local storage. Your data will be lost if you clear your browser's storage or use private browsing mode. Use the export feature to create backups.

## Getting started

Open the `kanban-board.html` file in your web browser. The board will load with four default
columns: To Do, In Progress, Review, and Done. You can
[change the board's title](#change-boards-title) and
[change each of the columns' titles](#change-column-title) .

> [!important]
> To have multiple kanban boards in the same browser you must copy the `kanban-board.html` file
> **and** change the value `7f3a9c2e1d` to something else in the following line:
>
> `const STORAGE_KEY = 'kb_7f3a9c2e1d';`

## Using cards

### Create a card

1. Press **Ctrl+`.`** (or **Cmd+`.`** on Mac) or click the green **+** button in the top right corner
2. A new card is added to the first column.
3. Edit the card's content.
4. Press **Ctrl+Enter/Return** (or **Cmd+Enter/Return** on Mac) to save the card.

> [!tip]
> To create multiple cards, create a card, then use the "Create a card" shortcut. The current
> card's content is saved and a new card created.

### Edit a card

1. Click on any card content to start editing
2. When done, press **Ctrl+Enter** (or **Cmd+Enter** on Mac) to save, or click outside the card
3. **Formatting options:**
   - `**bold**` for **bold** text
   - `_italic_` for _italic_ text
   - `` `code` `` for `code` formatting
   - URLs are automatically converted to clickable links
   - Checkboxes
     - `[ ]` for unchecked checkboxes
     - `[x]` for checked checkboxes

### Delete a card

1. Hover over a card.
2. Click the red **×** button that appears in the top-right corner.
3. Confirm deletion in the popup dialog.

### Move a card

Click and drag a card by its blue handle (left edge) to move it between columns or reorder within a column.

## Working with columns

### Reorder cards within a column

Drag and drop cards in a column to reorder them.

### Collapse a column

Click the arrow button (▼) in any column header to collapse/expand that column. Collapsed columns show only the title vertically, allowing more room for the other columns.

### Change column title

1. Click on any column title to edit it directly.
2. Type your new title.
3. Press **Enter** to save the new title.

## Change board's title

To change the board's title, select it and enter the new title. The new title is saved immediately.

## Settings

Click the settings button (gear icon) in the top left corner to access the application settings.

### Export board

You can export a board.

**Use cases for exporting:**

- Creating backups of your board
- Transferring boards between browsers or devices
- Sharing board templates with others
- Archiving completed projects

To export a board:

- In the Settings modal, click **Export board** to download your current board as a JSON file.

The exported file includes:

- All columns and cards
- Board title
- Export timestamp
- Version information

The exported file is named with a timestamp (e.g., `kanban-board-2025-10-13T14-30-45.json`) for easy organization.

### Import board

You can export a board from a JSON file exported from this application.

> [!important]
> Importing replaces your current board with the data from the file. This action cannot be undone
> You will be prompted to confirm before the import starts.

**To import a board:**

1. Click **Import board**.
2. Select a JSON file exported from this application.
3. Review the warning message.
4. Click **Import** to confirm and load the board.

The application validates the imported file to ensure it has the correct structure. If the file is invalid, you'll receive an error message.

## Technical details

- **Storage key:** `kb_7f3a9c2e1d`
- **Storage format:** JSON
- **Browser compatibility:** Modern browsers with localStorage support
- **No server required:** Fully client-side application

## Tips

- **Regular backups:** Export your board regularly to prevent data loss
- **Multiple boards:** You can use different exported JSON files as templates for different projects
- **Formatting:** Use checkboxes for task lists and track progress directly on cards
- **Organization:** Collapse columns you're not actively working on to focus on current tasks

## Changelog

1.0.9

- Added handling of URL-based storage keys using the query parameter. To have both
  personal and work kanban boards, append `?board=<name>` to the URL. For example, for a personal
  board, append `?board=personal` and for a work board append `?board=work`.

1.0.8

- Added automatic addition of a new checkbox or bullet point when you press enter/return and the
  current line has a checkbox or bullet point.

1.0.7

- Add setting to strikethrough text of selected checkboxes.

1.0.6

- Fixed data corruption which resulted in card data being loaded into a column's title.
- Added a version number to the settings modal (and the source code).
- Changed localStorage key to a variable, making it easier to copy the kanban board and use
  multiple copies in the same browser.
- Edited and updated the README to note the above changes.

1.0.5

- Fixed some color choices so that elements are clearly visible in both light and dark modes.
- A new card is now blank when it is created. Previously the text "New card" was added.

1.0.4

- Added dark mode.

1.0.3

- Added option to directly edit the board's title (previously required going into Settings).

1.0.2

- Added keyboard shortcut:
  - `Command/Control`+`.` - New card

1.0.1

- Added export and import feature.

1.0.0

- Initial release.

## Troubleshooting

### A card's text has been loaded as a column heading

Fixed in version 1.0.5.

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
