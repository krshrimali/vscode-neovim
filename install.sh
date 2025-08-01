#!/bin/bash

# Neovim Everywhere Extension Installer

echo "🚀 Installing Neovim Everywhere Extension..."

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js and npm first."
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found. Please run this script from the extension directory."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

echo "🔨 Compiling TypeScript..."
npm run compile

# Check if vsce is installed globally
if ! command -v vsce &> /dev/null; then
    echo "📦 Installing vsce (Visual Studio Code Extension manager)..."
    npm install -g vsce
fi

echo "📦 Packaging extension..."
vsce package

# Find the generated .vsix file
VSIX_FILE=$(ls *.vsix 2>/dev/null | head -n 1)

if [ -z "$VSIX_FILE" ]; then
    echo "❌ Failed to create .vsix file"
    exit 1
fi

echo "✅ Extension packaged successfully: $VSIX_FILE"
echo ""
echo "🎯 To install in VSCode/Cursor:"
echo "1. Open VSCode/Cursor"
echo "2. Press Ctrl+Shift+P (Cmd+Shift+P on Mac)"
echo "3. Type 'Extensions: Install from VSIX...'"
echo "4. Select the file: $VSIX_FILE"
echo ""
echo "Or run: code --install-extension $VSIX_FILE"
echo ""
echo "🎮 After installation:"
echo "- Press Space (leader key) to see available commands"
echo "- Use Ctrl+hjkl to navigate between panels"
echo "- Check the status bar for the keyboard icon"
echo ""
echo "📚 For more keymaps, copy keybindings/additional-keymaps.json to your VSCode keybindings.json"
echo ""
echo "🎉 Happy coding with Neovim keymaps everywhere!"