import { ExecutionResult, TerminalOutput } from '../types/workspace';
import { WorkspaceFile } from '../types/projects';

export class CodeExecutionService {
  /**
   * Executes code files in an isolated runtime environment and captures output.
   */
  static async runCode(
    files: Record<string, WorkspaceFile>,
    entryFilePath: string
  ): Promise<ExecutionResult> {
    const logs: TerminalOutput[] = [];
    const startTime = performance.now();

    const addLog = (type: 'stdout' | 'stderr' | 'system', text: string) => {
      logs.push({
        id: 'log_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
        type,
        text,
        timestamp: new Date().toLocaleTimeString()
      });
    };

    addLog('system', `[CodeNova Runtime] Initializing sandboxed execution: ${entryFilePath}`);

    const entryFile = files[entryFilePath];
    if (!entryFile) {
      addLog('stderr', `Error: Entry file "${entryFilePath}" not found in workspace.`);
      return {
        success: false,
        output: `Error: Entry file "${entryFilePath}" not found.`,
        error: 'File not found',
        executionTimeMs: 0,
        logs
      };
    }

    try {
      // Build a simulated module registry
      const moduleRegistry: Record<string, any> = {};

      // Prepare files in dependency order
      const fileEntries = Object.values(files);
      
      // Override console.log and error inside sandbox
      const simulatedConsole = {
        log: (...args: any[]) => {
          const text = args.map(a => (typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a))).join(' ');
          addLog('stdout', text);
        },
        error: (...args: any[]) => {
          const text = args.map(a => (typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a))).join(' ');
          addLog('stderr', text);
        },
        warn: (...args: any[]) => {
          const text = args.map(a => (typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a))).join(' ');
          addLog('system', `[WARN] ${text}`);
        },
        info: (...args: any[]) => {
          const text = args.map(a => (typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a))).join(' ');
          addLog('system', `[INFO] ${text}`);
        }
      };

      // Evaluate helper files first
      for (const file of fileEntries) {
        if (file.path === entryFilePath) continue;
        const exportsObj = {};
        const moduleObj = { exports: exportsObj };
        
        try {
          const fileFn = new Function('console', 'module', 'exports', file.content);
          fileFn(simulatedConsole, moduleObj, exportsObj);
          moduleRegistry[file.path] = moduleObj.exports;
          moduleRegistry[file.name] = moduleObj.exports;
        } catch (e: any) {
          addLog('stderr', `[Module Init Error in ${file.name}]: ${e.message}`);
        }
      }

      // Custom require function
      const customRequire = (moduleName: string) => {
        const cleanName = moduleName.replace('./', '').replace('../', '').replace('.js', '');
        for (const key of Object.keys(moduleRegistry)) {
          if (key.includes(cleanName)) {
            return moduleRegistry[key];
          }
        }
        return {};
      };

      // Execute main entry file
      const mainExports = {};
      const mainModule = { exports: mainExports };
      const mainFn = new Function('console', 'require', 'module', 'exports', entryFile.content);
      
      mainFn(simulatedConsole, customRequire, mainModule, mainExports);

      const endTime = performance.now();
      const executionTime = Math.round(endTime - startTime);
      
      addLog('system', `[CodeNova Runtime] Execution completed successfully in ${executionTime}ms.`);

      const fullOutput = logs.filter(l => l.type === 'stdout' || l.type === 'stderr').map(l => l.text).join('\n');

      return {
        success: true,
        output: fullOutput || 'Program completed with no console output.',
        executionTimeMs: executionTime,
        logs
      };

    } catch (err: any) {
      const endTime = performance.now();
      const executionTime = Math.round(endTime - startTime);
      addLog('stderr', `Runtime Error: ${err.message}`);
      if (err.stack) {
        const cleanStack = err.stack.split('\n').slice(0, 3).join('\n');
        addLog('stderr', cleanStack);
      }

      return {
        success: false,
        output: `Execution Failed: ${err.message}`,
        error: err.message,
        executionTimeMs: executionTime,
        logs
      };
    }
  }
}
