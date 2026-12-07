# HookLab — React Custom Hooks Toolkit

HookLab is a personal productivity workspace built with React, Vite, and Tailwind CSS. It demonstrates how React Hooks can be used to create reusable functionality and interactive features in a real application.

This project was developed as part of the **SheCanCode React Hooks — In-Class Activity 16: Build Your Hooks Toolkit**.

## Project Overview

HookLab brings together eight custom React Hooks to power a functional workspace.

The application allows users to:
- Enable and disable focus mode.
- Create, edit, search, and delete notes.
- Search notes using debounced input.
- Automatically save workspace information in local storage.
- Monitor browser window dimensions.
- Check internet connection status.
- Use keyboard shortcuts to control the interface.
- Close the Quick Search popup by clicking outside it.
- Update the browser tab title dynamically.

## Technologies Used

- **React** — Building reusable UI components.
- **Vite** — Development server and build tool.
- **Tailwind CSS** — Responsive styling and layout.
- **JavaScript** — Application logic and custom Hooks.
- **Lucide React** — Interface icons.
- **Browser APIs** — Local Storage, window events, keyboard events, and online/offline events.

No backend or external UI component library is required.

## Project Structure

```text
src/
├── assets/
├── component/
│   ├── Footer.jsx
│   ├── Navigation.jsx
│   ├── ToggleDemo.jsx
│   ├── DebounceDemo.jsx
│   ├── DocumentTitleDemo.jsx
│   ├── LocalStorageDemo.jsx
│   └── WindowSizeDemo.jsx
├── hooks/
│   ├── useToggle.js
│   ├── useDebounce.js
│   ├── useDocumentTitle.js
│   ├── useLocalStorage.js
│   ├── useWindowSize.js
│   ├── useOnlineStatus.js
│   ├── useKeyPress.js
│   └── useClickOutside.js
├── App.jsx
├── index.css
└── main.jsx
```

## Understanding the Fundamentals

- **Component:** A reusable piece of a React user interface that returns JSX.
- **Plain function:** A JavaScript function that performs a task and can return a value.
- **Custom Hook:** A reusable JavaScript function whose name starts with `use` and allows components to share React Hook logic.

## The Eight Custom Hooks

| Hook | Purpose | Application Usage |
|---|---|---|
| `useToggle` | Manages a boolean value. | Enables and disables focus mode. |
| `useDebounce` | Delays updates until the user stops changing a value. | Makes note searching less frequent while typing. |
| `useDocumentTitle` | Updates the browser tab title. | Displays the workspace name in the browser tab. |
| `useLocalStorage` | Saves and retrieves data from browser storage. | Persists workspace information and notes after refresh. |
| `useWindowSize` | Tracks browser window dimensions. | Displays the current window width and height. |
| `useOnlineStatus` | Tracks internet connection status. | Displays Online or Offline status. |
| `useKeyPress` | Tracks keyboard key press and release events. | Supports keyboard shortcuts and Escape functionality. |
| `useClickOutside` | Detects clicks outside a referenced element. | Closes the Quick Search popup when clicking outside. |

## Assignment Requirements

### Part A — Hook Foundations
- Created the `src/hooks` directory.
- Explained components, plain functions, and custom Hooks.

### Part B — Basic Custom Hooks
- Implemented `useToggle`.
- Implemented `useDebounce`.
- Implemented `useDocumentTitle`.
- Integrated the Hooks into the workspace.

### Part C — Browser and Storage Hooks
- Implemented `useLocalStorage`.
- Implemented `useWindowSize`.
- Implemented `useOnlineStatus`.
- Checked saved notes after refreshing.
- Tested window resizing and offline/online status.

### Part D — Interaction Hooks
- Implemented `useKeyPress` with keydown and keyup event handling.
- Implemented `useClickOutside` using a React ref.
- Integrated keyboard shortcuts and outside-click handling into the workspace.

### Part E — Quality Checks
- Added event listener cleanup using `removeEventListener`.
- Added timer cleanup using `clearTimeout`.
- Used descriptive Hook names.
- Included dependency arrays in Effects.
- Built the application successfully.
- Checked the responsive interface.

### Part F — Explaining a Hook
A custom Hook can be explained by describing:
1. **Inputs:** The values or arguments passed into the Hook.
2. **Return value:** The data or functions returned to the component.
3. **State:** The information managed by `useState`, when needed.
4. **Effect:** The side effect performed using `useEffect`, when needed.
5. **Cleanup:** The function that removes listeners or clears timers when needed.

## Testing

The following checks were performed during development:

| Feature | Result |
|---|---|
| Application build (`npm run build`) | Successful |
| Application launch (`npm run dev`) | Successful |
| Note persistence after refresh | Passed |
| Window resize updates | Passed |
| Offline status detection | Passed |
| Online status restoration | Passed |
| Escape keyboard shortcut | Passed |

The Quick Search inside/outside click behavior and mobile responsiveness should also be checked during the final review.

## Installation and Setup

Clone the repository and open the project directory:

```bash
git clone <https://github.com/niyomubyeyi150-sudo/react-onepage.git>
cd react-onepage
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

## Learning Outcomes

Through this activity, I practised:

- Creating reusable custom Hooks.
- Managing component state with `useState`.
- Handling side effects with `useEffect`.
- Cleaning up event listeners and timers.
- Using React refs to detect outside clicks.
- Working with browser APIs.
- Persisting application data with local storage.
- Building interactive and responsive React interfaces.

## Conclusion

HookLab demonstrates how custom React Hooks make application logic reusable, organized, and easier to maintain. Instead of using Hooks only in isolated examples, this project applies all eight Hooks to features within one functional productivity workspace.
