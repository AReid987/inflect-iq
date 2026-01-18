'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play, Square, Trash2, Download, Copy, Settings, Terminal, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CommandHistory {
  id: string;
  command: string;
  output: string;
  timestamp: Date;
  status: 'success' | 'error' | 'running';
}

export default function Home() {
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [workingDirectory, setWorkingDirectory] = useState('/home/user');
  const [selectedEnvironment, setSelectedEnvironment] = useState('local');
  const outputRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [output]);

  const executeCommand = async () => {
    if (!command.trim()) return;

    const commandId = Date.now().toString();
    const newHistory: CommandHistory = {
      id: commandId,
      command,
      output: '',
      timestamp: new Date(),
      status: 'running'
    };

    setHistory(prev => [newHistory, ...prev]);
    setIsRunning(true);
    setOutput(prev => prev + `$ ${command}\n`);

    try {
      const response = await fetch('/api/cli/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          command,
          workingDirectory,
          environment: selectedEnvironment
        }),
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        let result = '';
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value);
          result += chunk;
          setOutput(prev => prev + chunk);
          scrollToBottom();
        }

        setHistory(prev => prev.map(h => 
          h.id === commandId 
            ? { ...h, output: result, status: 'success' }
            : h
        ));

        toast({
          title: "Command executed successfully",
          description: `Command: ${command}`,
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      const errorOutput = `Error: ${errorMessage}\n`;
      
      setOutput(prev => prev + errorOutput);
      setHistory(prev => prev.map(h => 
        h.id === commandId 
          ? { ...h, output: errorOutput, status: 'error' }
          : h
      ));

      toast({
        title: "Command execution failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsRunning(false);
      setCommand('');
    }
  };

  const clearOutput = () => {
    setOutput('');
    toast({
      title: "Output cleared",
      description: "Terminal output has been cleared",
    });
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
    toast({
      title: "Copied to clipboard",
      description: "Terminal output has been copied",
    });
  };

  const downloadOutput = () => {
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tradingagents-output-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Download started",
      description: "Terminal output is being downloaded",
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      executeCommand();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <div className="flex items-center justify-center gap-3">
            <TrendingUp className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              TradingAgents
            </h1>
            <BarChart3 className="h-8 w-8 text-purple-600" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Control your autonomous trading agents through an intuitive web interface. 
            Create, monitor, and manage AI-powered trading strategies without command-line expertise.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Badge variant="outline">AI-Powered</Badge>
            <Badge variant="outline">Real-time</Badge>
            <Badge variant="outline">Multi-Exchange</Badge>
          </div>
        </div>

        <Tabs defaultValue="terminal" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="terminal" className="flex items-center gap-2">
              <Terminal className="h-4 w-4" />
              Terminal
            </TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="terminal" className="space-y-4">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Terminal className="h-5 w-5 text-blue-600" />
                    Trading Agents Terminal
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {workingDirectory}
                    </Badge>
                    <Badge variant={selectedEnvironment === 'local' ? 'default' : 'secondary'} className="text-xs">
                      {selectedEnvironment}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <ScrollArea className="h-96 w-full rounded-md border bg-black text-green-400 p-4 font-mono text-sm" ref={outputRef}>
                  <pre className="whitespace-pre-wrap">{output || 'TradingAgents Terminal Ready...\nType "help" for available commands.\n'}</pre>
                </ScrollArea>

                <div className="flex gap-2">
                  <Input
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter TradingAgents command (e.g., help, list-agents, portfolio)..."
                    disabled={isRunning}
                    className="font-mono"
                  />
                  <Button 
                    onClick={executeCommand} 
                    disabled={isRunning || !command.trim()}
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {isRunning ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {isRunning ? 'Running...' : 'Execute'}
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={clearOutput}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear
                  </Button>
                  <Button variant="outline" size="sm" onClick={copyOutput}>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadOutput}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Command History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96 w-full">
                  {history.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Terminal className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No command history yet</p>
                      <p className="text-sm">Execute some commands to see them here</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {history.map((item) => (
                        <Card key={item.id} className="p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-2">
                            <code className="text-sm font-mono bg-muted px-3 py-1 rounded-md">
                              {item.command}
                            </code>
                            <div className="flex items-center gap-2">
                              <Badge variant={item.status === 'success' ? 'default' : 'destructive'} className="text-xs">
                                {item.status}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {item.timestamp.toLocaleTimeString()}
                              </span>
                            </div>
                          </div>
                          <pre className="text-xs text-muted-foreground font-mono whitespace-pre-wrap max-h-20 overflow-y-auto bg-muted p-2 rounded">
                            {item.output || 'No output'}
                          </pre>
                        </Card>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Working Directory</label>
                  <Input
                    value={workingDirectory}
                    onChange={(e) => setWorkingDirectory(e.target.value)}
                    placeholder="/path/to/working/directory"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Environment</label>
                  <Select value={selectedEnvironment} onValueChange={setSelectedEnvironment}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="local">Local Development</SelectItem>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                      <SelectItem value="paper-trading">Paper Trading</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Quick Commands</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {[
                      'help', 
                      'list-agents', 
                      'portfolio', 
                      'balances', 
                      'trades', 
                      'market-data BTC/USD',
                      'create-agent my-trader',
                      'run-agent my-trader'
                    ].map((cmd) => (
                      <Button
                        key={cmd}
                        variant="outline"
                        size="sm"
                        onClick={() => setCommand(cmd)}
                        className="font-mono justify-start text-xs h-8"
                      >
                        {cmd}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    <span>TradingAgents Web Interface v1.0.0</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Secure • Real-time • Multi-Exchange Support
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}