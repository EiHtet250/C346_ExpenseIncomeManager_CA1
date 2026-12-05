# C346 Expense & Income Manager

A React Native (Expo) list app for tracking money coming in and going out. Each entry has a description, a dollar amount and a type (Income or Expense). One tap on the main screen shows your total income, total expense, and whether you have a surplus or a deficit.

Built for Republic Polytechnic C346 CA1 (List App Prototype).

## Features

- **Grouped list view**: a `SectionList` shows entries in an Income section and an Expense section
- **Add**: create a new entry with the *Add New* button
- **Edit**: tap any entry to change its description, amount or type
- **Delete**: remove an entry from the Edit screen, after a confirmation prompt
- **Cancel**: leave the Add or Edit screen without saving
- **Summary**: the *Summary* button adds up all entries and reports the surplus or deficit

## Extra Features

| Feature | How it works | Lesson |
|---|---|---|
| **Data persistence** | Entries are saved on the phone with `AsyncStorage`, so they are still there after the app is closed. Data is converted with `JSON.stringify` before saving and `JSON.parse` after loading. | Week 7 |
| **Section header icons** | Each section shows an Ionicon (down arrow for Income, up arrow for Expense). The icon name is stored in `Data.js`. | L12 |
| **Input validation** | Add and Edit check that the description and amount are not empty. If one is missing, an alert is shown and nothing is saved. | L05 |
| **Change type when editing** | A Picker on the Edit screen lets the user move an entry between Income and Expense (`splice` from the old section, `push` into the new one). | L12 |
| **Bottom button bar** | The two main buttons sit side by side at the bottom of the screen using Flexbox (`flexDirection: 'row'`, `flex: 1`). | L08 |
| **Expense photos** | Expense entries can store an optional image URL. On Home, tap *View photo* / *Hide photo* to show or hide it. Uses `useState` to remember which photo is open and `if` to show the link only when an image exists. | L12 |
| **Background image** | Each screen shows an online photo behind the content, using an `Image` with `position: 'absolute'` (the replacement for the deprecated `ImageBackground`). | L12 |

## Screenshots

| Home | Add | Edit |
|---|---|---|
| ![Home](screenshots/home.png) | ![Add](screenshots/add.png) | ![Edit](screenshots/edit.png) |

| View photo | Summary |
|---|---|
| ![View photo](screenshots/photo.png) | ![Summary](screenshots/summary.png) |

## How to run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android/iOS), or press `a` for an Android emulator or `w` for the web.

## Project structure

```
App.js          Starts the app (shows Navigation)
Navigation.js   Stack navigation (Home, Add, Edit)
Data.js         List data, grouped into Income / Expense sections
Home.js         SectionList + Add New and Summary buttons
Add.js          Add a new entry
Edit.js         Edit or delete an existing entry
```
