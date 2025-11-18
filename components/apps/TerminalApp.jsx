"use client";
import { useEffect, useRef } from 'react';
import { useSystemStore } from '../../lib/store';

export default function TerminalApp(){
  const ref = useRef(null);
  const termRef = useRef(null);
  const cwdRef = useRef('/');
  const { vfsList, vfsWriteFile, vfsMkdir } = useSystemStore();
  const prompt = ()=> `${cwdRef.current} $ `;

  const run = async (line)=>{
    const [cmd, ...args] = line.trim().split(/\s+/);
    switch(cmd){
      case 'help': return 'Available: help, ls, pwd, echo, clear, touch, mkdir, cat, whoami, date';
      case 'pwd': return cwdRef.current;
      case 'ls': return vfsList(cwdRef.current).map(x=>x.name).join('  ');
      case 'echo': return args.join(' ');
      case 'touch': if(args[0]){ vfsWriteFile((cwdRef.current==='/'?'':cwdRef.current)+ '/'+args[0], ''); return ''; } return 'usage: touch <file>';
      case 'mkdir': if(args[0]){ vfsMkdir((cwdRef.current==='/'?'':cwdRef.current)+ '/'+args[0]); return ''; } return 'usage: mkdir <dir>';
      case 'cat': return 'Not implemented in demo';
      case 'clear': termRef.current.clear(); return '';
      case 'whoami': return 'guest';
      case 'date': return new Date().toString();
      case 'cd': return 'cd is not available in demo';
      default: return cmd? `${cmd}: command not found`: '';
    }
  };

  useEffect(()=>{
    let term, fitAddon;
    (async()=>{
      await import('xterm/css/xterm.css');
      const { Terminal } = await import('xterm');
      const { FitAddon } = await import('xterm-addon-fit');
      term = new Terminal({ theme:{ background: '#0a0a0a' }, cursorBlink: true });
      fitAddon = new FitAddon();
      term.loadAddon(fitAddon);
      term.open(ref.current);
      fitAddon.fit();
      term.writeln('Web Terminal - type "help"');
      const printPrompt = ()=> term.write(`\r\n${prompt()}`);
      printPrompt();
      let buffer='';
      term.onKey(({key, domEvent})=>{
        const { keyCode } = domEvent;
        if(key === '\r'){
          const line = buffer; buffer='';
          (async()=>{
            const out = await run(line);
            if(out) term.writeln(`\r\n${out}`);
            printPrompt();
          })();
        } else if(key === '\u007F'){ // backspace
          if(buffer.length>0){ buffer = buffer.slice(0,-1); term.write('\b \b'); }
        } else if(keyCode>=32 && keyCode<=126){ buffer += key; term.write(key);
        }
      });
      termRef.current = term;
      const onResize = ()=> fitAddon.fit();
      window.addEventListener('resize', onResize);
    })();
    return ()=>{ try{ window.removeEventListener('resize', ()=>{});}catch{} if(term) term.dispose(); };
  },[]);

  return <div ref={ref} className="w-full h-full"/>;
}
