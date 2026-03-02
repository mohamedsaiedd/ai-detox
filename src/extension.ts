import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    // 1. Create a status bar item
    const myStatusBarItem: vscode.StatusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Left,
        100
    );

    // Command to run on click
    myStatusBarItem.command = 'aiDetox.toggle'; 
    myStatusBarItem.show();

    // Function to update the status bar UI based on the setting
    function updateStatusBarItem() {
        // Get the current setting (true = AI is disabled)
        const isAIDisabled = vscode.workspace.getConfiguration().get('chat.disableAIFeatures');

        if (isAIDisabled) {
            myStatusBarItem.text = "$(debug-disconnect) AI Detox";
            myStatusBarItem.tooltip = "Click to turn ON AI assistance";
        } else {
            myStatusBarItem.text = "$(debug-connected) AI Detox";
            myStatusBarItem.tooltip = "Click to turn OFF AI assistance";
        }
    }

    // 2. Register the toggle command
    let toggleDisposable = vscode.commands.registerCommand('aiDetox.toggle', async () => {
        const config = vscode.workspace.getConfiguration();
        const currentState = config.get('chat.disableAIFeatures');
        
        // Toggle the setting (opposite of current state)
        await config.update('chat.disableAIFeatures', !currentState, vscode.ConfigurationTarget.Global);
        // vscode.commands.executeCommand('workbench.action.reloadWindow');
        // Update the UI
        updateStatusBarItem();
        
        const message = !currentState ? "AI Features Disabled." : "AI Features Enabled.";
        vscode.window.showInformationMessage(message);
    });

    // Initialize status bar
    updateStatusBarItem();

    context.subscriptions.push(myStatusBarItem, toggleDisposable);
}

export function deactivate() {}

