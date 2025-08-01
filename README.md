# Neovim Everywhere

A comprehensive VSCode/Cursor extension that brings Neovim-style keymaps to **every** part of the interface - not just the editor. Navigate between panels, chat windows, outline, search, and everything else using familiar Neovim keybindings with full leader key support.

## ✨ Features

- **🎯 Complete Interface Coverage**: Neovim keymaps work everywhere - chat, outline, search, file explorer, terminal, and all panels
- **⌨️ Leader Key Support**: Full `<leader>` key functionality (Space by default) for complex commands
- **🚀 Window Navigation**: Use `Ctrl+hjkl` to navigate between any VSCode panels and windows  
- **📋 List Navigation**: Navigate lists, trees, and menus with `hjkl` keys
- **🔍 Search Integration**: Neovim-style search navigation in all search interfaces
- **🎨 Visual Feedback**: Status bar indicator shows leader key state
- **⚙️ Configurable**: Customize leader key and enable/disable specific features

## 🚀 Quick Start

### Installation

1. **Install the Extension**:
   ```bash
   # Clone this repository
   git clone <repository-url>
   cd neovim-everywhere
   
   # Install dependencies
   npm install
   
   # Compile the extension
   npm run compile
   
   # Package the extension (optional)
   npx vsce package
   ```

2. **Install in VSCode/Cursor**:
   - Open VSCode/Cursor
   - Go to Extensions (`Ctrl+Shift+X`)
   - Click "Install from VSIX..." and select the generated `.vsix` file
   - OR: Copy the folder to your extensions directory

3. **Enable the Extension**:
   - The extension activates automatically
   - You'll see a keyboard icon in the status bar
   - Press `Space` (leader key) to see available commands

## 🎮 Key Mappings

### Window Navigation
| Key | Action |
|-----|--------|
| `Ctrl+h` | Focus left panel/window |
| `Ctrl+j` | Focus down panel/window |
| `Ctrl+k` | Focus up panel/window |
| `Ctrl+l` | Focus right panel/window |
| `Escape` | Return to editor from any panel |

### List & Tree Navigation
| Key | Action |
|-----|--------|
| `j` | Move down in lists |
| `k` | Move up in lists |
| `h` | Collapse tree node |
| `l` | Expand tree node |
| `Enter` | Select item |

### Leader Key Commands (`Space + key`)
| Key | Action |
|-----|--------|
| `Space f` | Quick Open Files |
| `Space s` | Search in Files |
| `Space Space` | Command Palette |
| `Space e` | Toggle Explorer |
| `Space o` | Focus Outline |
| `Space t` | Toggle Terminal |
| `Space c` | Focus Chat |
| `Space q` | Close Editor |
| `Space w` | Save File |
| `Space n` | New File |
| `Space v` | Split Vertical |
| `Space h` | Split Horizontal |
| `Space z` | Toggle Zen Mode |
| `Space p` | Show All Symbols |
| `Space g` | Go to Symbol |
| `Space r` | Find References |
| `Space d` | Go to Declaration |

### Advanced Leader Commands
| Key | Action |
|-----|--------|
| `Space b` | Show All Editors |
| `Space Shift+b` | Close Other Editors |
| `Space u` | Reopen Closed Editor |
| `Space Shift+r` | Reload Window |
| `Space Shift+s` | Save All Files |
| `Space Shift+q` | Close All Editors |
| `Space Shift+z` | Toggle Full Screen |
| `Space i` | Toggle Dev Tools |

### Editor Tab Navigation
| Key | Action |
|-----|--------|
| `Shift+h` | Previous Editor |
| `Shift+l` | Next Editor |
| `Space Shift+h` | Move Editor Left |
| `Space Shift+l` | Move Editor Right |

### Search Navigation
| Key | Action |
|-----|--------|
| `n` | Next search result |
| `Shift+n` | Previous search result |

### Chat Window
| Key | Action |
|-----|--------|
| `Space x` | Clear chat |
| `Space n` | New chat (when in chat) |

### Terminal Navigation
| Key | Action |
|-----|--------|
| `Ctrl+h` | Focus previous terminal pane |
| `Ctrl+l` | Focus next terminal pane |
| `Ctrl+Shift+t` | Split terminal |
| `Ctrl+Shift+w` | Kill terminal |

## ⚙️ Configuration

### Extension Settings

Access via `File > Preferences > Settings` and search for "Neovim Everywhere":

```json
{
  "neovimEverywhere.leaderKey": " ",
  "neovimEverywhere.enableWindowNavigation": true,
  "neovimEverywhere.enableListNavigation": true,
  "neovimEverywhere.enableLeaderCommands": true
}
```

### Advanced Keymaps

For even more comprehensive Neovim experience, import the additional keymaps from `keybindings/additional-keymaps.json`:

1. Open Command Palette (`Ctrl+Shift+P`)
2. Type "Preferences: Open Keyboard Shortcuts (JSON)"
3. Copy contents from `keybindings/additional-keymaps.json`
4. Paste into your `keybindings.json`

This adds:
- **Ctrl+W** window management (like Neovim)
- **G-prefixed** commands (`gd`, `gr`, `gi`, etc.)
- **Advanced editor navigation** (`gg`, `G`, `0`, `$`, etc.)
- **Window resizing** with Alt+hjkl
- **And much more!**

## 🎯 Usage Examples

### Navigating Between Chat and Code
1. Press `Space c` to open chat
2. Type your question
3. Press `Ctrl+l` to return to editor
4. Press `Space o` to check outline
5. Press `Escape` to return to editor

### Quick File Operations
1. Press `Space f` to open file finder
2. Press `Space n` to create new file
3. Press `Space w` to save
4. Press `Space v` to split vertically

### Advanced Window Management
1. Press `Ctrl+w v` to split vertically (with additional keymaps)
2. Press `Ctrl+w h` to focus left window
3. Press `Ctrl+w =` to equalize window sizes
4. Press `Ctrl+w q` to close current window

## 🔧 Development

### Building from Source

```bash
# Clone repository
git clone <repository-url>
cd neovim-everywhere

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch for changes during development
npm run watch
```

### Testing

1. Press `F5` in VSCode to launch Extension Development Host
2. Test keymaps in the new window
3. Check console for any errors

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🐛 Troubleshooting

### Keymaps Not Working
- Ensure the extension is activated (check status bar)
- Verify no conflicting extensions
- Check VSCode keybinding conflicts in `File > Preferences > Keyboard Shortcuts`

### Leader Key Issues
- Default leader key is `Space`
- Make sure you're not in an input field
- Check the status bar for leader key state

### Chat Commands Not Working
- Ensure you're using Cursor or have a compatible chat extension
- Some commands may vary between VSCode and Cursor

### Performance Issues
- The extension is lightweight, but if you experience issues:
- Disable unused features in settings
- Check for conflicts with other Vim extensions

## 🎮 Why This Extension?

Most Vim extensions only work in the editor. **Neovim Everywhere** brings the power of Neovim keybindings to:

- ✅ **Chat interfaces** (Cursor AI, Copilot Chat)
- ✅ **File explorer** and tree views
- ✅ **Search panels** and results
- ✅ **Outline and symbol navigation**
- ✅ **Terminal and integrated panels**
- ✅ **Settings and preference panels**
- ✅ **Quick pick menus and dialogs**
- ✅ **Everything else!**

## 📝 License

MIT License - feel free to modify and distribute!

## 🙏 Acknowledgments

- Inspired by Neovim's excellent keymap system
- Built for the VSCode/Cursor community
- Special thanks to all Vim/Neovim users who refuse to use the mouse! 🖱️❌

---

**Happy coding with Neovim keymaps everywhere!** 🚀
