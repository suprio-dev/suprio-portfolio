
import { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  Terminal,
  Code2,
  GitBranch,
  Sparkles,
} from "lucide-react";

const commands = [
  {
    command: "whoami",
    output: [
      "Suprio Adhikary",
      "CS Undergraduate · Full Stack Developer",
      "Open Source Contributor",
    ],
  },
  {
    command: "ls ./projects",
    output: [
      "EventSphere/",
      "An event discovery and management platform.",
      "Currently building 🚀",
    ],
  },
  {
    command: "cat ./stack",
    output: [
      "Languages  → C · Java · JavaScript · HTML · CSS",
      "Frontend   → React · Tailwind · Axios · Redux Toolkit",
      "UI         → shadcn/ui · Radix UI · Embla · Lucide",
      "Backend    → Node.js · Express.js · MongoDB",
      "Tools      → Git · GitHub · Vite · Postman",
    ],
  },
  {
    command: "git status",
    output: [
      "Working tree clean ✓",
      "Always learning. Always building.",
    ],
  },
];

const fireflies = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 47 + 13) % 100}%`,
  top: `${(i * 61 + 9) % 100}%`,
  delay: (i % 8) * 0.55,
  duration: 4 + (i % 5),
  size: i % 5 === 0 ? 3 : 2,
  color: ["#60A5FA", "#A78BFA", "#67E8F9"][i % 3],
}));

export default function IdCard() {
  const reduce = useReducedMotion();

  const [commandIndex, setCommandIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);

  const current = commands[commandIndex];

  // Animated command typing
  useEffect(() => {
    if (reduce) {
      setTyped(current.command);
      setShowOutput(true);
      return;
    }

    let index = 0;
    setTyped("");
    setShowOutput(false);

    const typing = setInterval(() => {
      index++;
      setTyped(current.command.slice(0, index));

      if (index >= current.command.length) {
        clearInterval(typing);

        setTimeout(() => {
          setShowOutput(true);
        }, 350);
      }
    }, 65);

    return () => clearInterval(typing);
  }, [commandIndex, current.command, reduce]);

  // Cycle commands
  useEffect(() => {
    if (!showOutput || reduce) return;

    const timer = setTimeout(() => {
      setCommandIndex((prev) => (prev + 1) % commands.length);
    }, 3500);

    return () => clearTimeout(timer);
  }, [showOutput, reduce]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-[410px]"
    >
      {/* Deep space ambient glow */}
      <div className="pointer-events-none absolute -inset-12 -z-20 rounded-full bg-blue-500/[0.09] blur-[85px]" />

      <div className="pointer-events-none absolute -inset-8 -z-20 rounded-full bg-violet-500/[0.07] blur-[90px]" />

      {/* Fireflies */}
      {!reduce && (
        <div className="pointer-events-none absolute -inset-10 -z-10 overflow-hidden">
          {fireflies.map((particle, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
                backgroundColor: particle.color,
                boxShadow: `0 0 10px 2px ${particle.color}70`,
              }}
              animate={{
                x: [0, 12, -9, 0],
                y: [0, -20, 9, 0],
                opacity: [0.12, 0.9, 0.3, 0.12],
                scale: [0.7, 1.4, 0.8, 0.7],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Terminal */}
      <motion.div
        animate={
          reduce
            ? undefined
            : { y: [0, -5, 0] }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative overflow-hidden rounded-2xl border border-blue-300/[0.13] bg-[#0B1020]/95 shadow-[0_25px_90px_rgba(0,0,0,0.45),0_0_40px_rgba(59,130,246,0.07)] backdrop-blur-xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-4 py-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-gray-400">
            <Terminal size={13} className="text-blue-400" />
            suprio@dev — deep space
          </div>

          <Sparkles size={15} className="text-violet-400" />
        </div>

        {/* Terminal content */}
        <div className="min-h-[310px] p-5 font-mono text-[11px] leading-relaxed sm:p-6 sm:text-xs">

          {/* Session */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-500">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span>session_active</span>
            </div>

            <span className="text-[9px] tracking-widest text-gray-600">
              SYSTEM 001
            </span>
          </div>

          {/* Current command */}
          <div className="flex flex-wrap items-center gap-x-1.5">
            <span className="font-semibold text-emerald-400">
              suprio@dev
            </span>

            <span className="text-gray-600">:</span>

            <span className="text-blue-400">~</span>

            <span className="text-gray-400">$</span>

            <span className="text-gray-100">
              {typed}
            </span>

            {!showOutput && (
              <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-blue-400" />
            )}
          </div>

          {/* Command output */}
          <div className="mt-4 min-h-[155px]">
            {showOutput && (
              <motion.div
                key={current.command}
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-2"
              >
                {current.output.map((line, index) => (
                  <p
                    key={index}
                    className={`break-words ${
                      current.command === "whoami" && index === 0
                        ? "text-lg font-bold text-white"
                        : current.command === "ls ./projects" && index === 0
                          ? "font-semibold text-blue-300"
                          : "text-gray-400"
                    }`}
                  >
                    <span className="mr-2 text-emerald-400">
                      ›
                    </span>
                    {line}
                  </p>
                ))}
              </motion.div>
            )}
          </div>

          {/* Next prompt */}
          {showOutput && (
            <div className="mt-4 flex items-center gap-2 border-t border-white/[0.07] pt-4">
              <span className="text-emerald-400">
                suprio@dev
              </span>
              <span className="text-blue-400">~ $</span>

              <span className="inline-block h-4 w-1.5 animate-pulse bg-blue-400" />

              <span className="ml-auto text-[9px] tracking-wider text-gray-600">
                READY
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-4 py-3 text-[9px] font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <Code2 size={12} className="text-blue-400" />
            <span>DEVELOPER MODE</span>
          </div>

          <div className="flex items-center gap-2">
            <GitBranch size={12} className="text-violet-400" />
            <span>KEEP BUILDING</span>
          </div>
        </div>
      </motion.div>

      {/* Floating developer elements */}
      {!reduce && (
        <>
          <motion.div
            animate={{
              y: [0, -8, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-3 -top-5 rounded-xl border border-blue-400/20 bg-[#111a30] px-3 py-2.5 shadow-lg shadow-blue-500/10"
          >
            <span className="font-mono text-xs text-blue-300">
              {"<dev />"}
            </span>
          </motion.div>

          <motion.div
            animate={{
              y: [0, 7, 0],
              rotate: [0, -4, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-4 -left-3 rounded-xl border border-violet-400/20 bg-[#151329] px-3 py-2.5 shadow-lg shadow-violet-500/10"
          >
            <span className="font-mono text-[10px] text-violet-300">
              git commit ✓
            </span>
          </motion.div>
        </>
      )}
    </motion.div>
  );
}
