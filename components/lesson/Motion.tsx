"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useReducer, useRef, useState } from "react";
import { BUTTON, GHOST } from "@/components/ui/styles";
import type { Motion as MotionData } from "@/lib/content/motion";
import { HELP, useVisit } from "@/lib/help";
import { grab, isHeldBy, type Hold } from "@/lib/hold";
import { averageSlope, averageSpeed, change, distanceRun, lastSecond, playMotion, runnerAt, shownTime, slopeAt, startMotion, trackOf, type MotionAct, type MotionState } from "@/lib/motion";
import { tidy, type Point } from "@/lib/plane";
import { Head, Label, SVG, W } from "./ink";
import { Fact, Tasks } from "./Tasks";

const SIDE = 34;
const EDGE = 26;
const TRACK_HEIGHT = 62;
const TRACK_LINE = 36;
const RUNNER_RADIUS = 9;
const RUNNER_AT = TRACK_LINE - RUNNER_RADIUS - 2;
const HEADING_LENGTH = 24;
const GRAPH_TOP = 30;
const GRAPH_HEIGHT = 210;
const GRAPH_BOTTOM = 48;
const SECONDS_AT = 22;
const SECONDS_NAME_AT = 40;
const TOUCH_RADIUS = 22;
const RING_RADIUS = 15;
const DOT_RADIUS = 9;
const NUMBER_STEPS = [1, 2, 5, 10, 20];
const ROOM_FOR_TICK = 8;
const ROOM_ACROSS = 30;
const ROOM_UP = 20;
const TIME_STEP = 0.1;
const MILLISECONDS = 1000;
const KEYS: Record<string, number> = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 };

const signed = (n: number) => String(tidy(n)).replace("-", "\u2212");
const UNITS = { position: { value: "m", rate: "m/s", name: "Position", axis: "↑ meters" }, velocity: { value: "m/s", rate: "m/s²", name: "Velocity", axis: "↑ velocity, m/s" } };
type Units = (typeof UNITS)[keyof typeof UNITS];
const divided = (amount: number, seconds: number, rate: number, units: Units) => `${signed(amount)}\u00a0${units.value} ÷\u00a0${seconds}\u00a0s ${tidy(rate) === rate ? "=" : "≈"}\u00a0${signed(rate)}\u00a0${units.rate}`;
const whole = ([low, high]: Point) => Array.from({ length: high - low + 1 }, (_, i) => low + i);
const numbered = (range: Point, unit: number, room: number) => {
  const every = NUMBER_STEPS.find((step) => step * unit >= room) ?? NUMBER_STEPS[NUMBER_STEPS.length - 1];
  return whole(range).filter((n) => n % every === 0);
};

function Track({ y, at, velocity }: { y: Point; at: number; velocity: number }) {
  const unit = (W - 2 * EDGE) / (y[1] - y[0]);
  const x = (meters: number) => EDGE + (meters - y[0]) * unit;
  const numbers = numbered(y, unit, ROOM_ACROSS);
  const heading = Math.sign(velocity) * HEADING_LENGTH;
  return (
    <svg viewBox={`0 0 ${W} ${TRACK_HEIGHT}`} className={SVG} aria-hidden="true">
      <path d={`M${x(y[0])} ${TRACK_LINE}H${x(y[1])}${(unit < ROOM_FOR_TICK ? numbers : whole(y)).map((n) => `M${x(n)} ${TRACK_LINE - 3}v6`).join("")}`} stroke="var(--field)" strokeWidth="1.5" />
      {numbers.map((n) => <Label key={n} x={x(n)} y={TRACK_LINE + 15} s={n === 0 ? "0 m" : signed(n)} bold={n === 0} quiet={n !== 0} />)}
      {heading !== 0 && (
        <>
          <path d={`M${x(at)} ${RUNNER_AT}h${heading}`} stroke="var(--text)" strokeWidth="2" />
          <Head from={[x(at), RUNNER_AT]} to={[x(at) + heading, RUNNER_AT]} />
        </>
      )}
      <circle cx={x(at)} cy={RUNNER_AT} r={RUNNER_RADIUS} fill="var(--accent)" stroke="var(--accent-edge)" strokeWidth="1.5" />
    </svg>
  );
}

function Graph({ y, points, units, time, alt, onSet }: { y: Point; points: number[]; units: Units; time: number; alt: string; onSet: (second: number, to: number) => void }) {
  const svg = useRef<SVGSVGElement>(null);
  const hold = useRef<Hold>(null);
  const seconds = lastSecond(points);
  const across = (W - SIDE - EDGE) / seconds;
  const up = GRAPH_HEIGHT / (y[1] - y[0]);
  const x = (second: number) => SIDE + second * across;
  const top = (meters: number) => GRAPH_TOP + (y[1] - meters) * up;
  const pointAt = (e: React.PointerEvent | React.MouseEvent): Point => {
    const box = svg.current!.getBoundingClientRect();
    const scale = W / box.width;
    return [((e.clientX - box.left) * scale - SIDE) / across, y[1] - ((e.clientY - box.top) * scale - GRAPH_TOP) / up];
  };
  const nearestSecond = (second: number) => Math.min(seconds, Math.max(0, Math.round(second)));
  const letGo = (e: React.PointerEvent) => {
    if (isHeldBy(hold.current, e.pointerId)) hold.current = null;
  };
  const line = points.map((at, second) => `${second ? "L" : "M"}${x(second)} ${top(at)}`).join("");
  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${W} ${GRAPH_TOP + GRAPH_HEIGHT + GRAPH_BOTTOM}`}
      className={`${SVG} mt-2 select-none`}
      role="group"
      aria-label={alt}
      onClick={(e) => {
        if ((e.target as Element).closest("[data-second]")) return;
        const [second, to] = pointAt(e);
        onSet(nearestSecond(second), to);
        e.currentTarget.querySelectorAll<SVGElement>("[data-second]")[nearestSecond(second)]?.focus({ preventScroll: true });
      }}
    >
      <g aria-hidden="true">
        <path d={whole(y).map((n) => `M${SIDE} ${top(n)}H${x(seconds)}`).join("") + points.map((_, second) => `M${x(second)} ${GRAPH_TOP}v${GRAPH_HEIGHT}`).join("")} stroke="var(--line)" strokeWidth="1" />
        <path d={`M${SIDE} ${top(0)}H${x(seconds)}M${SIDE} ${GRAPH_TOP}v${GRAPH_HEIGHT}`} stroke="var(--field)" strokeWidth="1.5" />
        {numbered(y, up, ROOM_UP).map((n) => <Label key={n} x={SIDE - 14} y={top(n)} s={signed(n)} anchor="end" quiet />)}
        {points.map((_, second) => <Label key={second} x={x(second)} y={GRAPH_TOP + GRAPH_HEIGHT + SECONDS_AT} s={String(second)} quiet />)}
        <Label x={2} y={8} s={units.axis} anchor="start" quiet />
        <Label x={W - 2} y={GRAPH_TOP + GRAPH_HEIGHT + SECONDS_NAME_AT} s="seconds →" anchor="end" quiet />
        <path d={`M${x(time)} ${GRAPH_TOP}v${GRAPH_HEIGHT}`} stroke="var(--text-2)" strokeWidth="1.5" strokeDasharray="3 4" />
        <path d={line} fill="none" stroke="var(--accent-edge)" strokeWidth="4" strokeLinejoin="round" />
      </g>
      {points.map((at, second) => (
        <g
          key={second}
          data-second={second}
          role="slider"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label={`${units.name} at ${second} s`}
          aria-valuemin={y[0]}
          aria-valuemax={y[1]}
          aria-valuenow={at}
          aria-valuetext={`${at} ${units.value}`}
          transform={`translate(${x(second)} ${top(at)})`}
          className="group cursor-grab touch-none outline-none active:cursor-grabbing"
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            hold.current = grab(hold.current, e.pointerId, e.isPrimary);
            if (isHeldBy(hold.current, e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => isHeldBy(hold.current, e.pointerId) && onSet(second, pointAt(e)[1])}
          onPointerUp={letGo}
          onPointerCancel={letGo}
          onKeyDown={(e) => {
            const to = e.key === "Home" ? y[0] : e.key === "End" ? y[1] : at + KEYS[e.key];
            if (Number.isNaN(to) || e.altKey || e.ctrlKey || e.metaKey) return;
            e.preventDefault();
            onSet(second, to);
          }}
        >
          <circle r={TOUCH_RADIUS} fill="transparent" />
          <circle r={RING_RADIUS} fill="none" stroke="var(--focus)" strokeWidth="2.5" className="opacity-0 group-focus-visible:opacity-100" />
          <circle r={DOT_RADIUS} fill="var(--accent)" stroke="var(--accent-edge)" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}

function useClock(end: number, onEnd: () => void) {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const stopAt = (to: number) => {
    cancelAnimationFrame(frame.current);
    setIsRunning(false);
    setTime(to);
  };
  const finish = () => {
    stopAt(end);
    onEnd();
  };
  const run = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    stopAt(0);
    setIsRunning(true);
    let began: number | undefined;
    const tick = (now: number) => {
      began ??= now;
      const passed = (now - began) / MILLISECONDS;
      if (passed >= end) return finish();
      setTime(passed);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  return { time, isRunning, run, stopAt };
}

export function Motion({ motion, caption, alt }: { motion: MotionData; caption: string; alt: string }) {
  const id = useId();
  const { help } = useVisit(usePathname());
  const [{ points, tasksDone }, act] = useReducer((before: MotionState, one: MotionAct) => playMotion(motion, before, one), motion, startMotion);
  const seconds = lastSecond(points);
  const { time, isRunning, run, stopAt } = useClock(seconds, () => act({ do: "play" }));
  const { tasks, hints, y } = motion;
  const isVelocity = motion.of === "velocity";
  const units = UNITS[motion.of ?? "position"];
  const runner = runnerAt(motion, points, time);
  const shown = shownTime(time);
  const clock = `${shown.toFixed(1)} s`;
  const now = runnerAt(motion, points, shown);
  const position = <Fact name={`Position at ${clock}`}>{`${signed(now.position)} m`}</Fact>;
  const velocity = <Fact name={isVelocity ? `Velocity at ${clock}` : "Velocity right then"}>{`${signed(now.velocity)} m/s`}</Fact>;
  return (
    <div className="figure w-full max-w-[528px]">
      <Tasks caption={caption} tasks={tasks} done={tasksDone} />
      <div className="mx-auto max-w-[420px]">
        <Track y={trackOf(motion)} at={runner.position} velocity={runner.velocity} />
        <Graph
          y={y}
          points={points}
          units={units}
          time={time}
          alt={alt}
          onSet={(second, to) => {
            stopAt(second);
            act({ do: "set", second, to });
          }}
        />
        <label htmlFor={id} className="mt-2 flex justify-between gap-4 text-small">
          <span>Time</span>
          <span className="font-semibold tabular-nums">{clock}</span>
        </label>
        <input id={id} type="range" min={0} max={seconds} step={TIME_STEP} value={time} aria-valuetext={`${clock}: the runner is at ${signed(now.position)} m`} onChange={(e) => stopAt(Number(e.target.value))} className="dial w-full" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={run} className={`${BUTTON} ${GHOST}`}>
          {isRunning ? "Play from the start" : "Play"}
        </button>
        <button
          type="button"
          onClick={() => {
            stopAt(0);
            act({ do: "again" });
          }}
          className={`${BUTTON} border-transparent px-2 text-text-2 underline hover:bg-surface-2`}
        >
          Start again
        </button>
      </div>
      <div className="mt-4 rounded-ui bg-surface-2 px-4 py-1">
        {isVelocity ? velocity : position}
        {isVelocity ? position : velocity}
        {isVelocity && <Fact name="Acceleration right then">{`${signed(slopeAt(points, shown))} m/s²`}</Fact>}
        <Fact name={isVelocity ? "Average acceleration" : "Average velocity"}>{divided(change(points), seconds, averageSlope(points), units)}</Fact>
        {!isVelocity && <Fact name="Average speed">{divided(distanceRun(points), seconds, averageSpeed(points), units)}</Fact>}
      </div>
      {help >= HELP.lines && tasksDone < tasks.length && <p className="mt-3 text-small text-text-2">{hints[Math.min(tasksDone, hints.length - 1)]}</p>}
    </div>
  );
}
