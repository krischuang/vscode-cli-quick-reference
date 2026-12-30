import * as vscode from 'vscode';
import { TOPICS, UPSELL_HTML, Topic } from './content';

function renderPanel(context: vscode.ExtensionContext, topic: Topic) {
  const panel = vscode.window.createWebviewPanel(
    'cliQuickReference',
    topic.title,
    vscode.ViewColumn.Beside,
    { enableScripts: false }
  );
  panel.webview.html = `
    <!doctype html>
    <html>
      <body style="font-family: var(--vscode-font-family); padding: 0 16px;">
        <h2>${topic.title}</h2>
        ${topic.html}
        ${UPSELL_HTML}
      </body>
    </html>
  `;
}

function renderAll(context: vscode.ExtensionContext) {
  const panel = vscode.window.createWebviewPanel(
    'cliQuickReferenceAll',
    'CLI Quick Reference — All Topics',
    vscode.ViewColumn.Beside,
    { enableScripts: false }
  );
  const sections = TOPICS.map((t) => `<h2>${t.title}</h2>${t.html}`).join('\n');
  panel.webview.html = `
    <!doctype html>
    <html>
      <body style="font-family: var(--vscode-font-family); padding: 0 16px;">
        ${sections}
        ${UPSELL_HTML}
      </body>
    </html>
  `;
}

export function activate(context: vscode.ExtensionContext) {
  const commandMap: Record<string, string> = {
    'cliQuickReference.showGitUndo': 'gitUndo',
    'cliQuickReference.showGhCli': 'ghCli',
    'cliQuickReference.showPytest': 'pytest',
    'cliQuickReference.showRegex': 'regex',
    'cliQuickReference.showShell': 'shell',
  };

  for (const [command, topicId] of Object.entries(commandMap)) {
    context.subscriptions.push(
      vscode.commands.registerCommand(command, () => {
        const topic = TOPICS.find((t) => t.id === topicId);
        if (topic) {
          renderPanel(context, topic);
        }
      })
    );
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('cliQuickReference.showAll', () => {
      renderAll(context);
    })
  );
}

export function deactivate() {}
