"use client";

import { useEffect, useMemo, useState } from "react";

// Adapted from Aceternity UI Terminal.
type TokenType =
  | "command"
  | "flag"
  | "string"
  | "number"
  | "operator"
  | "path"
  | "variable"
  | "comment"
  | "default";

interface Token {
  type: TokenType;
  value: string;
}

function tokenizeBash(text: string): Token[] {
  const tokens: Token[] = [];
  const words = text.split(/(\s+)/);

  let isFirstWord = true;

  for (const word of words) {
    if (/^\s+$/.test(word)) {
      tokens.push({ type: "default", value: word });
      continue;
    }

    if (word.startsWith("#")) {
      tokens.push({ type: "comment", value: word });
      continue;
    }

    if (word.startsWith("$")) {
      tokens.push({ type: "variable", value: word });
      isFirstWord = false;
      continue;
    }

    if (word.startsWith("--") || word.startsWith("-")) {
      tokens.push({ type: "flag", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^["'].*["']$/.test(word)) {
      tokens.push({ type: "string", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^\d+$/.test(word)) {
      tokens.push({ type: "number", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^[|>&<]+$/.test(word)) {
      tokens.push({ type: "operator", value: word });
      isFirstWord = true;
      continue;
    }

    if (word.includes("/") || word.startsWith(".") || word.startsWith("~")) {
      tokens.push({ type: "path", value: word });
      isFirstWord = false;
      continue;
    }

    if (isFirstWord) {
      tokens.push({ type: "command", value: word });
      isFirstWord = false;
      continue;
    }

    tokens.push({ type: "default", value: word });
  }

  return tokens;
}

const tokenColors: Record<TokenType, string> = {
  command: "text-emerald-400",
  flag: "text-sky-400",
  string: "text-amber-300",
  number: "text-purple-400",
  operator: "text-red-400",
  path: "text-cyan-300",
  variable: "text-pink-400",
  comment: "text-neutral-500",
  default: "text-neutral-300",
};

function SyntaxHighlightedText({ text }: { text: string }) {
  const tokens = tokenizeBash(text);

  return (
    <>
      {tokens.map((token, i) => (
        <span key={i} className={tokenColors[token.type]}>
          {token.value}
        </span>
      ))}
    </>
  );
}

type TerminalLine = {
  type: "command" | "output";
  content: string;
};

export interface TerminalProps {
  commands: readonly string[];
  outputs?: Readonly<Record<number, readonly string[]>>;
  active: boolean;
}

const emptyOutputs = {};

export function Terminal({
  commands,
  outputs = emptyOutputs,
  active,
}: TerminalProps) {
  const [frame, setFrame] = useState(0);
  const { frames, transcript } = useMemo(() => {
    const transcript: TerminalLine[] = [];
    const frames: {
      command: string;
      output: readonly string[];
      phase: "typing" | "running" | "result" | "clearing";
      delay: number;
    }[] = [{ command: "", output: [], phase: "typing", delay: 220 }];
    commands.forEach((command, index) => {
      const output = outputs[index] ?? [];
      transcript.push({ type: "command", content: command });
      output.forEach((content) => transcript.push({ type: "output", content }));
      for (let count = 1; count <= command.length; count++) {
        frames.push({
          command: command.slice(0, count),
          output: [],
          phase: "typing",
          delay: 46,
        });
      }
      frames.push({ command, output: [], phase: "running", delay: 440 });
      for (let count = 1; count <= output.length; count++) {
        frames.push({
          command,
          output: output.slice(0, count),
          phase: "result",
          delay: count === output.length ? 2100 : 210,
        });
      }
      for (let count = command.length; count >= 0; count--) {
        frames.push({
          command: command.slice(0, count),
          output: [],
          phase: "clearing",
          delay: count ? 22 : 450,
        });
      }
    });
    return { frames, transcript };
  }, [commands, outputs]);

  const current = frames[frame % frames.length];
  useEffect(() => {
    if (!active || frames.length < 2) return;
    const timeout = window.setTimeout(
      () => setFrame((value) => (value + 1) % frames.length),
      current.delay,
    );
    return () => window.clearTimeout(timeout);
  }, [active, current.delay, frame, frames.length]);

  const commandLine = (command: string) => (
    <>
      <span className="about-terminal__prompt">barmagna $ </span>
      <SyntaxHighlightedText text={command} />
    </>
  );

  const renderLine = (line: TerminalLine, index: number) => (
    <div key={index}>
      {line.type === "command" ? commandLine(line.content) : line.content}
    </div>
  );

  return (
    <div className="about-terminal" data-playing={active || frame > 0}>
      <div className="about-terminal__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <span>studio / terminal</span>
      </div>
      <div className="about-terminal__content">
        <div className="about-terminal__static">
          {transcript.map(renderLine)}
        </div>
        <div
          className="about-terminal__animated"
          aria-hidden="true"
          data-phase={current.phase}
        >
          <div>
            {commandLine(current.command)}
            {(current.phase === "typing" || current.phase === "clearing") && (
              <span className="about-terminal__cursor" />
            )}
          </div>
          {current.phase === "running" && (
            <div className="about-terminal__running">Running…</div>
          )}
          {current.output.map((line) => (
            <div key={line} className="about-terminal__result">
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
