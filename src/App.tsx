import { useState } from "react";
import { motion } from "motion/react";
import {
  Terminal,
  Code,
  Cpu,
  Check,
  Copy,
  ArrowRight,
  Server,
  Globe,
  Settings,
  Play,
  RotateCcw,
  BookOpen,
  Github
} from "lucide-react";

export default function App() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  
  // Customizable Lua Server options
  const [port, setPort] = useState<number>(8080);
  const [responseMsg, setResponseMsg] = useState<string>("Hello World!");
  const [host, setHost] = useState<string>("0.0.0.0");
  
  // Terminal simulator state
  const [simLogs, setSimLogs] = useState<string[]>([
    "System ready. Click 'Send Test Request' below to simulate a connection to the Lua HTTP server."
  ]);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Live generated Lua code block matching the specified options
  const getLuaCode = () => {
    return `--[=[
    Lua Basic HTTP Server
    ---------------------
    This script starts a basic HTTP server in Lua using the standard 'luasocket' library.
    It listens on port ${port} by default and responds with "${responseMsg}".

    To run this server:
    1. Ensure Lua and LuaRocks are installed.
    2. Install LuaSocket: 'luarocks install luasocket'
    3. Run this script: 'lua server.lua'
--]=]

local socket = require("socket")

-- Configuration
local PORT = ${port}
local HOST = "${host}"

-- Bind the server to the host and port
local server = assert(socket.bind(HOST, PORT))
local ip, actual_port = server:getsockname()
print("==========================================")
print("  Lua HTTP Server Initialized Successfully")
print("  Listening on http://" .. ip .. ":" .. actual_port)
print("  Press Ctrl+C to stop the server")
print("==========================================")

-- Event loop to accept and process client connections
while true do
    -- Wait for a client connection
    local client, accept_err = server:accept()
    
    if client then
        -- Set a timeout for reading/writing
        client:settimeout(10)
        
        -- Read HTTP request line (e.g., "GET / HTTP/1.1")
        local request_line, read_err = client:receive()
        
        if not read_err and request_line then
            print("[Request] " .. request_line)
            
            -- Read headers
            local header
            repeat
                header = client:receive()
            until not header or header == ""
            
            -- Prepare the response body
            local body = "${responseMsg}"
            
            -- Construct raw HTTP/1.1 response
            local response = "HTTP/1.1 200 OK\\r\\n" ..
                             "Content-Type: text/plain\\r\\n" ..
                             "Content-Length: " .. tostring(#body) .. "\\r\\n" ..
                             "Connection: close\\r\\n" ..
                             "Server: Custom-Lua-HTTP-Server\\r\\n\\r\\n" ..
                             body
            
            -- Send the full response to the client
            client:send(response)
        end
        client:close()
    end
end`;
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimLogs([]);

    const logSteps = [
      `[Lua Server] Initializing on http://${host}:${port}...`,
      `[Lua Server] Listening for incoming client connection...`,
      `[Client] Dispatching TCP connection to ${host}:${port}...`,
      `[Lua Server] Client connected from 127.0.0.1:52134`,
      `[Lua Server] [Read] GET / HTTP/1.1`,
      `[Lua Server] [Read] Host: localhost:${port}`,
      `[Lua Server] [Read] User-Agent: Custom-Lua-Client/1.0`,
      `[Lua Server] [Read] Connection: close`,
      `[Lua Server] Completed parsing headers. Processing request...`,
      `[Lua Server] Preparing payload: "${responseMsg}" (Length: ${responseMsg.length} bytes)`,
      `[Lua Server] [Send Response]:`,
      `  > HTTP/1.1 200 OK`,
      `  > Content-Type: text/plain`,
      `  > Content-Length: ${responseMsg.length}`,
      `  > Connection: close`,
      `  > Server: Custom-Lua-HTTP-Server`,
      `[Lua Server] Connection successfully closed by server.`,
      `[Client] Received: "${responseMsg}" (HTTP 200 OK)`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < logSteps.length) {
        setSimLogs(prev => [...prev, logSteps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 1500 + Math.random() * 50);
  };

  const resetSimulation = () => {
    setSimLogs(["System ready. Click 'Send Test Request' below to simulate a connection to the Lua HTTP server."]);
    setIsSimulating(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans selection:bg-teal-500 selection:text-slate-950">
      {/* Ambient glowing matrix details */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Top Header */}
      <header className="relative z-10 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-teal-400 animate-pulse" />
            <span className="font-mono text-sm tracking-widest text-slate-300 uppercase font-medium">Lua HTTP Sandbox</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-teal-400 border border-teal-500/30 rounded px-2.5 py-0.5 bg-teal-950/30">
              LuaSocket v3.0-rc1
            </span>
          </div>
        </div>
      </header>

      {/* Main Grid Area */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Description, Guides, and Configuration */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Card */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
            
            <div className="flex items-center gap-3 mb-4 text-teal-400">
              <Cpu className="h-6 w-6" />
              <h1 className="text-2xl font-display font-semibold tracking-tight text-white">Lua HTTP Server</h1>
            </div>
            
            <p className="text-slate-450 text-slate-400 text-sm leading-relaxed mb-6">
              Esta workspace contém o script completo de um servidor HTTP escrito em puro Lua. Ele usa o módulo <strong>luasocket</strong> para bindar soquetes TCP de rede e interpretar conexões e payloads HTTP baseados em texto.
            </p>

            <div className="border-t border-slate-800/80 pt-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Settings className="h-4 w-4" />
                <span>Configurar Servidor Lua</span>
              </div>

              {/* Host Configuration */}
              <div>
                <label className="block text-xs text-slate-500 mb-1 font-mono">Endereço HOST (Binding)</label>
                <input
                  type="text"
                  value={host}
                  onChange={(e) => setHost(e.target.value)}
                  className="w-full bg-slate-950/90 text-sm border border-slate-800 rounded px-3 py-2 text-teal-400 font-mono focus:outline-none focus:border-teal-500/50"
                  placeholder="0.0.0.0"
                />
              </div>

              {/* Port Configuration */}
              <div>
                <label className="block text-xs text-slate-500 mb-1 font-mono">Porta de Escuta (Port)</label>
                <input
                  type="number"
                  value={port}
                  onChange={(e) => setPort(Number(e.target.value))}
                  className="w-full bg-slate-950/90 text-sm border border-slate-800 rounded px-3 py-2 text-teal-400 font-mono focus:outline-none focus:border-teal-500/50"
                  placeholder="8080"
                />
              </div>

              {/* Default Response Msg */}
              <div>
                <label className="block text-xs text-slate-500 mb-1 font-mono">Payload de Resposta (GET /)</label>
                <input
                  type="text"
                  value={responseMsg}
                  onChange={(e) => setResponseMsg(e.target.value)}
                  className="w-full bg-slate-950/90 text-sm border border-slate-800 rounded px-3 py-2 text-slate-300 font-sans focus:outline-none focus:border-teal-500/50"
                  placeholder="Hello World!"
                />
              </div>
            </div>
          </div>

          {/* Running Local Guide Card */}
          <div className="bg-slate-900/20 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-400 mb-3">
              <BookOpen className="h-4 w-4" />
              <span>Como executar na sua máquina</span>
            </div>
            
            <ol className="space-y-4 text-xs font-sans text-slate-350 text-slate-400">
              <li className="flex items-start gap-2.5">
                <span className="bg-slate-800/80 text-teal-400 font-mono w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-slate-700/50">
                  1
                </span>
                <div>
                  <p className="font-semibold text-slate-200">Instalar Dependências</p>
                  <p className="mt-0.5">Certifique-se de que possui o Lua runtime e o gerenciador de pacotes LuaRocks instalado. Instale o LuaSocket no terminal:</p>
                  <div className="mt-2 flex items-center justify-between gap-2 p-2 bg-slate-950 rounded border border-slate-800 font-mono text-[10px] text-teal-350 text-teal-300">
                    <span>luarocks install luasocket</span>
                    <button
                      onClick={() => copyToClipboard("luarocks install luasocket", "luarocks")}
                      className="p-1 hover:bg-slate-800 rounded"
                    >
                      {copiedText === "luarocks" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    </button>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="bg-slate-800/80 text-teal-400 font-mono w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-slate-700/50">
                  2
                </span>
                <div>
                  <p className="font-semibold text-slate-200">Inicie o Servidor</p>
                  <p className="mt-0.5 mb-2">Salve o código gerado no arquivo local chamado <span className="text-teal-400">server.lua</span> e inicie o executável:</p>
                  <div className="flex items-center justify-between gap-2 p-2 bg-slate-950 rounded border border-slate-800 font-mono text-[10px] text-teal-350 text-teal-300">
                    <span>lua server.lua</span>
                    <button
                      onClick={() => copyToClipboard("lua server.lua", "luarun")}
                      className="p-1 hover:bg-slate-800 rounded"
                    >
                      {copiedText === "luarun" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    </button>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="bg-slate-800/80 text-teal-400 font-mono w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-slate-700/50">
                  3
                </span>
                <div>
                  <p className="font-semibold text-slate-200">Testar a Conexão</p>
                  <p className="mt-0.5">Abra outro terminal ou navegador no link <span className="text-teal-400 font-mono">http://localhost:{port}/</span> para receber a mensagem gerada!</p>
                </div>
              </li>
            </ol>
          </div>

          {/* GitHub Connection Card */}
          <div className="bg-gradient-to-br from-slate-900/60 to-slate-950/60 border border-slate-800/80 rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-teal-400 tracking-wider font-semibold block">GitHub Integration</span>
              <h3 className="text-sm font-medium text-white">Preparado para versionar no Git</h3>
              <p className="text-[11px] text-slate-400 md:max-w-xs leading-relaxed">
                Este repositório já contém tanto o frontend quanto o seu <code className="text-teal-400">server.lua</code> pronto para commits e pushes imediatos.
              </p>
            </div>
            <div className="p-3 bg-slate-950 rounded-full border border-slate-800 shrink-0 text-slate-300">
              <Github className="h-6 w-6" />
            </div>
          </div>

        </div>

        {/* Right Side: Generated Lua Code and Interactive TCP Simulator */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Code Viewer Panel */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl flex flex-col relative">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-teal-400" />
                <span className="text-sm font-medium font-display text-white">server.lua</span>
              </div>
              <button
                onClick={() => copyToClipboard(getLuaCode(), "mainlua")}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800/80 hover:bg-slate-800/80 text-xs font-semibold rounded-lg text-slate-300 hover:text-white transition flex items-center gap-1.5 focus:outline-none"
              >
                {copiedText === "mainlua" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-teal-400" />
                    <span className="text-teal-400">Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar server.lua</span>
                  </>
                )}
              </button>
            </div>

            {/* Generated Lua Pre */}
            <div className="relative">
              <pre className="overflow-x-auto p-4 bg-slate-950/80 rounded-xl border border-slate-800/60 font-mono text-xs text-slate-300 leading-relaxed max-h-[380px] overflow-y-auto custom-scrollbar">
                <code>{getLuaCode()}</code>
              </pre>
            </div>
          </div>

          {/* Interactive Socket Simulator Terminal */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800/80 shadow-2xl relative overflow-hidden flex flex-col">
            
            {/* Terminal Header Bar */}
            <div className="bg-slate-900 border-b border-slate-800/80 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-teal-400" />
                <span className="font-mono text-xs text-slate-300 uppercase tracking-widest font-medium">Lua Server Live Trace Log</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={resetSimulation}
                  disabled={isSimulating}
                  className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition disabled:opacity-30 disabled:hover:bg-transparent"
                  title="Limpar Terminais"
                >
                  <RotateCcw className="h-4.5 w-4.5" />
                </button>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-500/80" />
                </div>
              </div>
            </div>

            {/* Terminal Logging Window */}
            <div className="p-4 bg-slate-950 font-mono text-xs text-slate-450 text-slate-400 leading-relaxed min-h-[160px] max-h-[220px] overflow-y-auto flex flex-col gap-1 select-text">
              {simLogs.map((log, index) => {
                let colorClass = "text-slate-400";
                if (log.includes("[Lua Server]")) colorClass = "text-teal-400";
                if (log.includes("[Client]")) colorClass = "text-indigo-400";
                if (log.includes("[Error]")) colorClass = "text-red-400 font-bold";
                if (log.includes("> HTTP") || log.includes("> Content") || log.includes("> Server")) colorClass = "text-slate-500";
                
                return (
                  <div key={index} className={`font-mono border-l-2 bg-slate-950/40 pl-2.5 border-slate-900 ${colorClass}`}>
                    {log}
                  </div>
                );
              })}
              {isSimulating && (
                <div className="flex items-center gap-1.5 text-teal-400/80 font-mono mt-1 text-[11px] animate-pulse">
                  <span className="inline-block h-2 w-2 rounded-full bg-teal-500 animate-ping" />
                  <span>Processando pacotes TCP de socket...</span>
                </div>
              )}
            </div>

            {/* Test Action Trigger Bar */}
            <div className="bg-slate-900 border-t border-slate-800/80 p-3 flex justify-between items-center gap-4">
              <span className="text-[10px] text-slate-500 font-mono">
                Porta vinculada: {port}
              </span>
              <button
                onClick={runSimulation}
                disabled={isSimulating}
                className="px-4 py-2 bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 text-slate-950 font-semibold rounded-lg text-xs transition flex items-center gap-2 active:scale-95 disabled:pointer-events-none cursor-pointer max-w-sm"
              >
                <Play className="h-3.5 w-3.5 fill-slate-950 text-slate-950" />
                <span>Enviar Test Request (Mock Connection)</span>
              </button>
            </div>

          </div>

        </div>

      </main>

      {/* Footer Details */}
      <footer className="relative z-10 border-t border-slate-900/60 bg-slate-950 px-6 py-4 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between max-w-6xl w-full mx-auto gap-4">
        <p>© 2026 Lua Client Server Setup. Workspace configurado de acordo com as especificações do cliente.</p>
        <div className="flex gap-4 font-mono text-[10px]">
          <span className="text-slate-600">WORKSPACE STATE: SUCCESS</span>
        </div>
      </footer>
    </div>
  );
}
