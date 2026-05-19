# Mac Mini Setup — Move the bot to a 24/7 Mac

This sets up the Claude Code Telegram bot on a Mac Mini so it runs even when your main Mac is off.

---

## Before you start

On the Mac Mini:
1. Sign in with your Apple ID (same as your main Mac)
2. System Settings → Apple ID → iCloud → iCloud Drive → ON, with **"Desktop & Documents"** synced

After a few minutes, your Nexus folder should appear at `~/Desktop/Coding Projects/Nexus/` on the Mini via iCloud sync.

---

## Step 1 — Paste this whole block into Terminal on the Mac Mini

```bash
# ============================================
# CLAUDE BOT — MAC MINI SETUP
# ============================================

# 1. Install Node.js via nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm install 20
nvm use 20
nvm alias default 20

# 2. Install Claude Code CLI
npm install -g @anthropic-ai/claude-code
CLAUDE_PATH=$(which claude)
NODE_PATH=$(which node)
echo "Claude installed at: $CLAUDE_PATH"
echo "Node installed at: $NODE_PATH"

# 3. Clone the bot project
git clone https://github.com/slasherxp34/talk-with-claude.git ~/talk-with-claude
cd ~/talk-with-claude
npm install

# 4. Create .env
# IMPORTANT: replace the two REPLACE_ME values below with your own.
#   - TELEGRAM_BOT_TOKEN: get from @BotFather in Telegram (`/newbot` or `/token`).
#   - ALLOWED_CHAT_ID:    your numeric Telegram chat id (so only you can talk to the bot).
cat > ~/talk-with-claude/.env <<EOF
TELEGRAM_BOT_TOKEN=REPLACE_ME_WITH_YOUR_BOT_TOKEN
ALLOWED_CHAT_ID=REPLACE_ME_WITH_YOUR_CHAT_ID
NEXUS_DIR=$HOME/Desktop/Coding Projects/Nexus
DEFAULT_WORK_DIR=$HOME/Desktop/Coding Projects/Nexus
CLAUDE_BIN=$CLAUDE_PATH
AUTO_DELIVER=false
EOF

# 5. Make sure Nexus folder exists
mkdir -p "$HOME/Desktop/Coding Projects/Nexus"

# 6. Install LaunchAgent (auto-starts bot on boot, restarts on crash)
mkdir -p ~/Library/LaunchAgents ~/Library/Logs
cat > ~/Library/LaunchAgents/com.claude.bot.plist <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key><string>com.claude.bot</string>
    <key>ProgramArguments</key>
    <array>
        <string>$NODE_PATH</string>
        <string>$HOME/talk-with-claude/bot.js</string>
    </array>
    <key>WorkingDirectory</key><string>$HOME/talk-with-claude</string>
    <key>RunAtLoad</key><true/>
    <key>KeepAlive</key><true/>
    <key>StandardOutPath</key><string>$HOME/Library/Logs/claude-bot.log</string>
    <key>StandardErrorPath</key><string>$HOME/Library/Logs/claude-bot.log</string>
</dict>
</plist>
EOF

echo ""
echo "================================================"
echo "✅ INSTALLED."
echo ""
echo "TWO things left to do — in this order:"
echo ""
echo "  1. Authenticate Claude CLI:"
echo "       claude"
echo "     A browser opens — sign in with your Anthropic"
echo "     account. Then hit Ctrl+C in terminal to exit."
echo ""
echo "  2. Start the bot:"
echo "       launchctl load ~/Library/LaunchAgents/com.claude.bot.plist"
echo "       tail -f ~/Library/Logs/claude-bot.log"
echo ""
echo "     You should see '[bot] Polling started'."
echo "     Hit Ctrl+C to exit the log view — bot keeps running."
echo "================================================"
```

---

## Step 2 — Authenticate Claude (one-time)

After the install finishes, run on the Mac Mini:

```bash
claude
```

A browser opens. Sign in with your Anthropic account. Then `Ctrl+C` in the terminal to exit.

---

## Step 3 — Start the bot

```bash
launchctl load ~/Library/LaunchAgents/com.claude.bot.plist
tail -f ~/Library/Logs/claude-bot.log
```

You should see `[bot] Polling started`. Hit `Ctrl+C` to stop watching the log — the bot stays running in the background.

---

## Step 4 — Prevent Mac Mini from sleeping

```bash
sudo pmset -c sleep 0
```

Now the Mini stays awake 24/7 as long as it's plugged in.

---

## Step 5 — Stop the bot on your main Mac

Run this on **your main Mac** (not the Mini):

```bash
launchctl unload ~/Library/LaunchAgents/com.claude.bot.plist
```

Now all Telegram messages go to the Mini.

---

## Done

- Mini runs the bot 24/7
- You text @Claude834bot from anywhere
- Builds happen on the Mini in `~/Desktop/Coding Projects/Nexus/<company>/`
- iCloud syncs those files to your main Mac within seconds
- Open in VS Code on either machine

If anything errors during setup, paste the error and I'll fix it.
