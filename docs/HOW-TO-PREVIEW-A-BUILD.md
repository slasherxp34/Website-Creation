# How to preview a build on your Mac

When the Railway bot builds a site, the files live on Railway's server, not your Mac. Use this guide to pull them down and preview them locally.

---

## 1. Pull the files from Railway via Telegram

In Telegram to **@Claude834bot**:

```
/zip /workspace/<folder-name>
```

Replace `<folder-name>` with the actual folder Claude reported when it finished — e.g.

```
/zip /workspace/c-and-c-business-system
```

A zip file will appear in your Telegram chat. Tap to download it (saves to your Mac's Downloads folder).

---

## 2. Extract the zip into your Nexus folder

Open Terminal and run (replace the filename with whatever Telegram named it):

```bash
unzip ~/Downloads/c-and-c-business-system.zip -d "$HOME/Desktop/Coding Projects/Nexus/"

# Confirm the files are there
ls "$HOME/Desktop/Coding Projects/Nexus/c-and-c-business-system/"
```

You should see `index.html`, `services.html`, `how-it-works.html`, `contact.html`, `PROJECT.md`.

---

## 3. Open in VS Code

```bash
code "$HOME/Desktop/Coding Projects/Nexus/c-and-c-business-system"
```

(Or open VS Code → File → Open Folder → pick that folder.)

---

## 4. Start a local preview on your Mac

First kill any old preview server still running on port 8765:

```bash
lsof -ti:8765 | xargs kill 2>/dev/null
```

Then start a fresh server pointed at the new folder:

```bash
python3 -m http.server 8765 --directory "$HOME/Desktop/Coding Projects/Nexus/c-and-c-business-system"
```

Open **http://localhost:8765** in your browser.

To stop the server when done: hit `Ctrl+C` in the Terminal window where it's running.

---

## Shortcut: one-liner

Replace `c-and-c-business-system` with whatever folder name the bot reported:

```bash
FOLDER="c-and-c-business-system" && \
unzip -o ~/Downloads/${FOLDER}.zip -d "$HOME/Desktop/Coding Projects/Nexus/" && \
lsof -ti:8765 | xargs kill 2>/dev/null; \
python3 -m http.server 8765 --directory "$HOME/Desktop/Coding Projects/Nexus/${FOLDER}" &
sleep 1 && open http://localhost:8765
```

This extracts, kills the old server, starts a new one, and opens the browser — all in one shot.
