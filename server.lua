--[=[
    Lua Basic HTTP Server
    ---------------------
    This script starts a basic HTTP server in Lua using the standard 'luasocket' library.
    It listens on port 8080 by default and responds to any HTTP request on the root url "/" with "Hello World!".

    To run this server:
    1. Ensure Lua and LuaRocks are installed.
    2. Install LuaSocket: 'luarocks install luasocket'
    3. Run this script: 'lua server.lua'
--]=]

local socket = require("socket")

-- Set the port (defaults to 8080)
local PORT = 8080
local HOST = "0.0.0.0"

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
        -- Set a timeout for reading/writing to prevent blocking indefinitely
        client:settimeout(10)
        
        -- Read the first line of the request (HTTP Request line e.g., "GET / HTTP/1.1")
        local request_line, read_err = client:receive()
        
        if not read_err and request_line then
            print("[Request] " .. request_line)
            
            -- Read the rest of the HTTP headers until we find an empty line
            local header, header_err
            repeat
                header, header_err = client:receive()
            until not header or header == ""
            
            -- Prepare the response body
            local body = "Hello World!"
            
            -- Construct the raw HTTP/1.1 response
            local response = "HTTP/1.1 200 OK\r\n" ..
                             "Content-Type: text/plain\r\n" ..
                             "Content-Length: " .. tostring(#body) .. "\r\n" ..
                             "Connection: close\r\n" ..
                             "Server: Custom-Lua-HTTP-Server\r\n\r\n" ..
                             body
            
            -- Send the full response block to the client
            local send_res, send_err = client:send(response)
            if send_err then
                print("[Error] Failed to send response: " .. tostring(send_err))
            end
        else
            print("[Error] Failed to read request: " .. tostring(read_err))
        end
        
        -- Ensure the connection is securely closed from the server side
        client:close()
    else
        print("[Error] Connection acceptance failed: " .. tostring(accept_err))
    end
end
