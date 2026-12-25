[Français](README.fr.md) | English

# Kanban Board

A simple Kanban board with three columns (To Do, In Progress, Done) for tracking tasks. Cards can be moved using buttons or drag and drop, and the board is saved in the browser. Built with HTML, CSS, and JavaScript, with no libraries or server required.

Live demo: https://zorojuro6.github.io/kanban/

## Features

- Add a card, which is automatically placed in the "To Do" column.
- Move a card using the "←" and "→" buttons or by dragging and dropping it with the mouse.
- Edit a card's title: `Enter` saves the changes, while `Escape` cancels them.
- Delete a card.
- Empty titles or titles containing only whitespace are rejected with an error message.
- The board is saved in the browser using `localStorage` and reloaded when the page is opened.
- Invalid saved data is ignored instead of preventing the page from loading.
- If the board is open in two tabs, a change made in one tab automatically updates the other.
- Fully keyboard-accessible, with a visible focus outline.
- Actions (moving, deleting, and renaming cards) are announced through an `aria-live` region.

## Usage

To use the online version, simply open the website link.

No server is required to run it locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Zorojuro6/kanban.git
   cd kanban
   ```

2. Open `index.html` in a browser (double-click the file).

## How It Works

- Each card is an object `{ id, title, column }` but written in french. All cards are stored in **a single list**: moving a card simply means changing its column.
- The `id` is stable: it identifies the card rather than its position, since cards can move between columns and be deleted. When the board loads, the next `id` is calculated based on the highest existing `id`.
- Drag and drop uses the `dragstart`, `dragover`, and `drop` events. The "←" and "→" buttons remain available because mouse-based drag and drop cannot be used with a keyboard.
- Every change saves the board as JSON under the `kanban.cartes` key. When the board loads, each card is validated before being used.

## Project Structure

```text
kanban/
├── index.html   # page structure
├── style.css    # styles
└── script.js    # logic, saving, and loading
```

## Known Limitations

- The board is stored **in this browser, on this device**. It is not shared between a phone and a computer, and it disappears if the browser data is cleared.
- Cards cannot be reordered within a column: they remain in their original creation order.
- Only one card can be edited at a time. Starting to edit another card closes the previous one without saving its changes.
- Only one board is supported, with three fixed columns.
- Validation of saved data does not check whether `id` values are unique.
- No automated tests: all checks were performed manually.
- Tested in Microsoft Edge and Chrome, but not with a screen reader.

## Possible Improvements

- Allow cards to be reordered within a column.
- Support multiple boards or customizable columns.
- Add JSON export and import.
- Write automated tests for validation and card movement.