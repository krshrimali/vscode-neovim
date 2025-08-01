# Quick Installation Guide

## 🚀 Get Started in 3 Steps

### 1. Build the Extension
```bash
# Run the install script
./install.sh

# OR manually:
npm install
npm run compile
npm install -g @vscode/vsce  # Use the newer version
vsce package
```

### 2. Install in VSCode/Cursor
```bash
# Find the generated .vsix file and install it
code --install-extension neovim-everywhere-1.0.0.vsix

# OR through the UI:
# 1. Open VSCode/Cursor
# 2. Ctrl+Shift+P → "Extensions: Install from VSIX..."
# 3. Select the .vsix file
```

### 3. Start Using Neovim Keymaps!

**Immediately available:**
- `Ctrl+h/j/k/l` - Navigate between panels
- `Space` - Leader key (shows command menu)
- `j/k` - Navigate lists and trees
- `Escape` - Return to editor

**Essential Leader Commands:**
- `Space f` - Quick open files
- `Space e` - Toggle file explorer  
- `Space t` - Toggle terminal
- `Space c` - Focus chat (Cursor)
- `Space o` - Focus outline

## 🎯 Pro Tips

1. **Import Advanced Keymaps**: Copy `keybindings/additional-keymaps.json` to your VSCode keybindings for full Neovim experience

2. **Customize Settings**: Search "Neovim Everywhere" in VSCode settings to customize leader key and features

3. **Status Bar**: Watch the keyboard icon in status bar - it shows when leader key is active

## 🐛 Troubleshooting

- **Extension not working?** Check Extensions panel to ensure it's enabled
- **Keymaps conflicting?** Check Keyboard Shortcuts (Ctrl+K Ctrl+S) for conflicts  
- **Leader key not working?** Make sure you're not in an input field

---

**Ready to code with Neovim keymaps everywhere!** 🎮