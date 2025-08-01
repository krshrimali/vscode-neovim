import * as vscode from 'vscode';

interface KeymapConfig {
    leaderKey: string;
    enableWindowNavigation: boolean;
    enableListNavigation: boolean;
    enableLeaderCommands: boolean;
}

class NeovimEverywhereExtension {
    private context: vscode.ExtensionContext;
    private config: KeymapConfig;
    private leaderTimeout: NodeJS.Timeout | undefined;
    private leaderPressed: boolean = false;
    private statusBarItem: vscode.StatusBarItem;

    constructor(context: vscode.ExtensionContext) {
        this.context = context;
        this.config = this.loadConfiguration();
        this.statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
        this.statusBarItem.text = "$(keyboard) Neovim";
        this.statusBarItem.tooltip = "Neovim Everywhere - Leader key active";
        this.statusBarItem.show();
    }

    private loadConfiguration(): KeymapConfig {
        const config = vscode.workspace.getConfiguration('neovimEverywhere');
        return {
            leaderKey: config.get('leaderKey', ' '),
            enableWindowNavigation: config.get('enableWindowNavigation', true),
            enableListNavigation: config.get('enableListNavigation', true),
            enableLeaderCommands: config.get('enableLeaderCommands', true)
        };
    }

    public activate() {
        this.registerCommands();
        this.registerConfigurationChangeListener();
        
        // Watch for configuration changes
        vscode.workspace.onDidChangeConfiguration((e) => {
            if (e.affectsConfiguration('neovimEverywhere')) {
                this.config = this.loadConfiguration();
            }
        });
    }

    private registerCommands() {
        const commands = [
            vscode.commands.registerCommand('neovimEverywhere.focusLeft', () => this.focusLeft()),
            vscode.commands.registerCommand('neovimEverywhere.focusDown', () => this.focusDown()),
            vscode.commands.registerCommand('neovimEverywhere.focusUp', () => this.focusUp()),
            vscode.commands.registerCommand('neovimEverywhere.focusRight', () => this.focusRight()),
            vscode.commands.registerCommand('neovimEverywhere.leaderCommand', () => this.handleLeaderKey()),
            vscode.commands.registerCommand('neovimEverywhere.toggleOutline', () => this.toggleOutline()),
            vscode.commands.registerCommand('neovimEverywhere.toggleExplorer', () => this.toggleExplorer()),
            vscode.commands.registerCommand('neovimEverywhere.toggleTerminal', () => this.toggleTerminal()),
            vscode.commands.registerCommand('neovimEverywhere.toggleChat', () => this.toggleChat()),
            vscode.commands.registerCommand('neovimEverywhere.searchFiles', () => this.searchFiles()),
            vscode.commands.registerCommand('neovimEverywhere.searchInFiles', () => this.searchInFiles()),
            vscode.commands.registerCommand('neovimEverywhere.quickOpen', () => this.quickOpen()),
            vscode.commands.registerCommand('neovimEverywhere.commandPalette', () => this.commandPalette())
        ];

        commands.forEach(command => this.context.subscriptions.push(command));
    }

    private registerConfigurationChangeListener() {
        const disposable = vscode.workspace.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration('neovimEverywhere')) {
                this.config = this.loadConfiguration();
                vscode.window.showInformationMessage('Neovim Everywhere configuration updated!');
            }
        });
        this.context.subscriptions.push(disposable);
    }

    private async focusLeft() {
        try {
            await vscode.commands.executeCommand('workbench.action.navigateLeft');
        } catch {
            await vscode.commands.executeCommand('workbench.action.focusSideBar');
        }
    }

    private async focusDown() {
        try {
            await vscode.commands.executeCommand('workbench.action.navigateDown');
        } catch {
            await vscode.commands.executeCommand('workbench.action.focusPanel');
        }
    }

    private async focusUp() {
        try {
            await vscode.commands.executeCommand('workbench.action.navigateUp');
        } catch {
            await vscode.commands.executeCommand('workbench.action.focusActiveEditorGroup');
        }
    }

    private async focusRight() {
        try {
            await vscode.commands.executeCommand('workbench.action.navigateRight');
        } catch {
            await vscode.commands.executeCommand('workbench.action.focusActiveEditorGroup');
        }
    }

    private handleLeaderKey() {
        if (!this.config.enableLeaderCommands) {
            return;
        }

        this.leaderPressed = true;
        this.statusBarItem.text = "$(keyboard) Leader...";
        this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');

        // Clear any existing timeout
        if (this.leaderTimeout) {
            clearTimeout(this.leaderTimeout);
        }

        // Reset leader state after 2 seconds
        this.leaderTimeout = setTimeout(() => {
            this.resetLeaderState();
        }, 2000);

        // Show quick pick for leader commands
        this.showLeaderCommands();
    }

    private async showLeaderCommands() {
        const commands = [
            { label: 'f', description: 'Quick Open Files', command: 'workbench.action.quickOpen' },
            { label: 's', description: 'Search in Files', command: 'workbench.action.findInFiles' },
            { label: 'space', description: 'Command Palette', command: 'workbench.action.showCommands' },
            { label: 'e', description: 'Toggle Explorer', command: 'workbench.view.explorer' },
            { label: 'o', description: 'Focus Outline', command: 'outline.focus' },
            { label: 't', description: 'Toggle Terminal', command: 'workbench.action.terminal.toggleTerminal' },
            { label: 'c', description: 'Focus Chat', command: 'workbench.panel.chat.view.copilot.focus' },
            { label: 'q', description: 'Close Editor', command: 'workbench.action.closeActiveEditor' },
            { label: 'w', description: 'Save File', command: 'workbench.action.files.save' },
            { label: 'n', description: 'New File', command: 'workbench.action.files.newUntitledFile' },
            { label: 'v', description: 'Split Vertical', command: 'workbench.action.splitEditor' },
            { label: 'h', description: 'Split Horizontal', command: 'workbench.action.splitEditorDown' },
            { label: 'z', description: 'Toggle Zen Mode', command: 'workbench.action.toggleZenMode' },
            { label: 'p', description: 'Show All Symbols', command: 'workbench.action.showAllSymbols' },
            { label: 'g', description: 'Go to Symbol', command: 'workbench.action.gotoSymbol' },
            { label: 'r', description: 'Find References', command: 'references-view.findReferences' },
            { label: 'd', description: 'Go to Declaration', command: 'editor.action.goToDeclaration' }
        ];

        const selected = await vscode.window.showQuickPick(commands, {
            placeHolder: 'Leader + ?',
            matchOnDescription: true
        });

        this.resetLeaderState();

        if (selected) {
            await vscode.commands.executeCommand(selected.command);
        }
    }

    private resetLeaderState() {
        this.leaderPressed = false;
        this.statusBarItem.text = "$(keyboard) Neovim";
        this.statusBarItem.backgroundColor = undefined;
        if (this.leaderTimeout) {
            clearTimeout(this.leaderTimeout);
            this.leaderTimeout = undefined;
        }
    }

    private async toggleOutline() {
        await vscode.commands.executeCommand('outline.focus');
    }

    private async toggleExplorer() {
        await vscode.commands.executeCommand('workbench.view.explorer');
    }

    private async toggleTerminal() {
        await vscode.commands.executeCommand('workbench.action.terminal.toggleTerminal');
    }

    private async toggleChat() {
        try {
            // Try Cursor-specific chat command first
            await vscode.commands.executeCommand('workbench.panel.chat.view.copilot.focus');
        } catch {
            try {
                // Fallback to generic chat commands
                await vscode.commands.executeCommand('workbench.action.chat.open');
            } catch {
                vscode.window.showWarningMessage('Chat panel not available');
            }
        }
    }

    private async searchFiles() {
        await vscode.commands.executeCommand('workbench.action.quickOpen');
    }

    private async searchInFiles() {
        await vscode.commands.executeCommand('workbench.action.findInFiles');
    }

    private async quickOpen() {
        await vscode.commands.executeCommand('workbench.action.quickOpen');
    }

    private async commandPalette() {
        await vscode.commands.executeCommand('workbench.action.showCommands');
    }

    public dispose() {
        this.statusBarItem.dispose();
        if (this.leaderTimeout) {
            clearTimeout(this.leaderTimeout);
        }
    }
}

let extension: NeovimEverywhereExtension;

export function activate(context: vscode.ExtensionContext) {
    console.log('Neovim Everywhere extension is now active!');
    
    extension = new NeovimEverywhereExtension(context);
    extension.activate();

    // Add to subscriptions for proper cleanup
    context.subscriptions.push({
        dispose: () => extension.dispose()
    });

    vscode.window.showInformationMessage('Neovim Everywhere activated! Use Space as leader key for commands.');
}

export function deactivate() {
    if (extension) {
        extension.dispose();
    }
}