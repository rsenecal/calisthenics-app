'use client';

import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ─── Shared material ──────────────────────────────────────────────────────────
const NAVY   = new THREE.MeshLambertMaterial({ color: '#1A2563' });
const YELLOW = new THREE.MeshLambertMaterial({ color: '#F5B731' });
const FLOOR  = new THREE.MeshLambertMaterial({ color: '#E8EAF7', transparent: true, opacity: 0.6 });

// ─── Reusable geometry factories (created once) ───────────────────────────────
const G = {
  head:    new THREE.SphereGeometry(0.13, 12, 12),
  torso:   new THREE.CylinderGeometry(0.14, 0.12, 0.44, 10),
  hips:    new THREE.CylinderGeometry(0.13, 0.11, 0.17, 10),
  bar:     new THREE.CylinderGeometry(0.045, 0.045, 0.44, 8),   // shoulder bar (rotated 90°Z)
  uArm:    new THREE.CylinderGeometry(0.055, 0.045, 0.28, 8),
  fArm:    new THREE.CylinderGeometry(0.044, 0.035, 0.24, 8),
  thigh:   new THREE.CylinderGeometry(0.07,  0.06,  0.35, 8),
  calf:    new THREE.CylinderGeometry(0.055, 0.045, 0.33, 8),
  foot:    new THREE.BoxGeometry(0.11, 0.065, 0.21),
  joint:   new THREE.SphereGeometry(0.055, 8, 8),
  floor:   new THREE.PlaneGeometry(2.4, 2.4),
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function L(a: number, b: number, t: number) { return a + (b - a) * t; }
function S(t: number, speed = 1.4) { return (Math.sin(t * speed) + 1) / 2; }
function sin(t: number, speed = 1.4) { return Math.sin(t * speed); }

type Refs = {
  root:      THREE.Group | null;
  hips:      THREE.Group | null;
  spine:     THREE.Group | null;
  lShoulder: THREE.Group | null;
  rShoulder: THREE.Group | null;
  lElbow:    THREE.Group | null;
  rElbow:    THREE.Group | null;
  lHip:      THREE.Group | null;
  rHip:      THREE.Group | null;
  lKnee:     THREE.Group | null;
  rKnee:     THREE.Group | null;
};

function set(o: THREE.Object3D | null, p: 'rx'|'ry'|'rz'|'py', v: number) {
  if (!o) return;
  if (p === 'py') o.position.y = v;
  else o.rotation[p[1] as 'x'|'y'|'z'] = v;
}

function resetAll(r: Refs) {
  [r.root, r.hips, r.spine, r.lShoulder, r.rShoulder,
   r.lElbow, r.rElbow, r.lHip, r.rHip, r.lKnee, r.rKnee
  ].forEach(g => g?.rotation.set(0, 0, 0));
  if (r.hips) r.hips.position.y = 0.78;
  // slight resting arm angle
  if (r.lShoulder) r.lShoulder.rotation.z =  0.12;
  if (r.rShoulder) r.rShoulder.rotation.z = -0.12;
  if (r.lElbow) r.lElbow.rotation.x = -0.15;
  if (r.rElbow) r.rElbow.rotation.x = -0.15;
}

// ─── Exercise animations ──────────────────────────────────────────────────────

function aStand(t: number, r: Refs) {
  const s = sin(t, 0.7) * 0.03;
  set(r.spine, 'rx', s);
}

function aSquat(t: number, r: Refs) {
  const c = S(t, 1.4);
  set(r.hips,      'py', L(0.78, 0.44, c));
  set(r.spine,     'rx', L(0,  0.18, c));
  set(r.lHip,      'rx', L(0,  0.92, c));
  set(r.rHip,      'rx', L(0,  0.92, c));
  set(r.lKnee,     'rx', L(0, -1.55, c));
  set(r.rKnee,     'rx', L(0, -1.55, c));
  set(r.lShoulder, 'rx', L(0, -0.5,  c));
  set(r.rShoulder, 'rx', L(0, -0.5,  c));
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
}

function aPushup(t: number, r: Refs) {
  const c = S(t, 1.5);
  set(r.root,      'ry',  0.5);
  set(r.hips,      'py',  L(0.44, 0.22, c));
  set(r.spine,     'rx',  1.28);
  set(r.lShoulder, 'rx', -1.28);
  set(r.rShoulder, 'rx', -1.28);
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx',  L(-0.1, -1.45, c));
  set(r.rElbow,    'rx',  L(-0.1, -1.45, c));
  set(r.lHip,      'rx', -1.28);
  set(r.rHip,      'rx', -1.28);
  set(r.lKnee,     'rx',  0);
  set(r.rKnee,     'rx',  0);
}

function aJumpingJack(t: number, r: Refs) {
  const c = S(t, 2.2);
  set(r.hips,      'py',  L(0.78, 0.9, c));
  set(r.lShoulder, 'rx',  0);
  set(r.rShoulder, 'rx',  0);
  set(r.lShoulder, 'rz',  L(0.12, 2.6,  c));
  set(r.rShoulder, 'rz',  L(-0.12, -2.6, c));
  set(r.lElbow,    'rx', -0.15);
  set(r.rElbow,    'rx', -0.15);
  set(r.lHip,      'rz',  L(0, -0.52, c));
  set(r.rHip,      'rz',  L(0,  0.52, c));
  set(r.lHip,      'rx',  0);
  set(r.rHip,      'rx',  0);
  set(r.lKnee,     'rx',  0);
  set(r.rKnee,     'rx',  0);
}

function aLunge(t: number, r: Refs) {
  const c = S(t, 1.3);
  set(r.hips,      'py',  L(0.78, 0.5, c));
  set(r.spine,     'rx',  0.06);
  set(r.lHip,      'rx',  L(0, -0.65, c));
  set(r.lKnee,     'rx',  L(0,  0.5,  c));
  set(r.rHip,      'rx',  L(0,  0.92, c));
  set(r.rKnee,     'rx',  L(0, -1.15, c));
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx', -0.3);
  set(r.rElbow,    'rx', -0.3);
}

function aPlank(t: number, r: Refs) {
  const s = sin(t, 0.6) * 0.02;
  set(r.root,      'ry',  0.5);
  set(r.hips,      'py',  0.42 + s);
  set(r.spine,     'rx',  1.28);
  set(r.lShoulder, 'rx', -1.28);
  set(r.rShoulder, 'rx', -1.28);
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx',  0);
  set(r.rElbow,    'rx',  0);
  set(r.lHip,      'rx', -1.28);
  set(r.rHip,      'rx', -1.28);
  set(r.lKnee,     'rx',  0);
  set(r.rKnee,     'rx',  0);
}

function aMountainClimber(t: number, r: Refs) {
  const osc = sin(t, 2.8);
  set(r.root,      'ry',  0.5);
  set(r.hips,      'py',  0.42);
  set(r.spine,     'rx',  1.28);
  set(r.lShoulder, 'rx', -1.28);
  set(r.rShoulder, 'rx', -1.28);
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx',  0);
  set(r.rElbow,    'rx',  0);
  set(r.lHip,      'rx',  L(-1.28, -0.35, (osc + 1) / 2));
  set(r.rHip,      'rx',  L(-1.28, -0.35, (-osc + 1) / 2));
  set(r.lKnee,     'rx',  L(0, 1.1, (osc + 1) / 2));
  set(r.rKnee,     'rx',  L(0, 1.1, (-osc + 1) / 2));
}

function aBurpee(t: number, r: Refs) {
  const phase = (t % 3.2) / 3.2;
  if (phase < 0.25) {
    const p = phase / 0.25;
    set(r.root, 'ry', 0); set(r.hips, 'py', L(0.78, 0.44, p));
    set(r.spine, 'rx', L(0, 0.18, p));
    set(r.lHip, 'rx', L(0, 0.92, p)); set(r.rHip, 'rx', L(0, 0.92, p));
    set(r.lKnee, 'rx', L(0, -1.55, p)); set(r.rKnee, 'rx', L(0, -1.55, p));
    set(r.lShoulder, 'rx', L(0, -0.5, p)); set(r.rShoulder, 'rx', L(0, -0.5, p));
    set(r.lShoulder, 'rz', 0.12); set(r.rShoulder, 'rz', -0.12);
  } else if (phase < 0.5) {
    const p = (phase - 0.25) / 0.25;
    set(r.root, 'ry', L(0, 0.5, p)); set(r.hips, 'py', L(0.44, 0.42, p));
    set(r.spine, 'rx', L(0.18, 1.28, p));
    set(r.lHip, 'rx', L(0.92, -1.28, p)); set(r.rHip, 'rx', L(0.92, -1.28, p));
    set(r.lKnee, 'rx', L(-1.55, 0, p)); set(r.rKnee, 'rx', L(-1.55, 0, p));
    set(r.lShoulder, 'rx', L(-0.5, -1.28, p)); set(r.rShoulder, 'rx', L(-0.5, -1.28, p));
    set(r.lElbow, 'rx', L(-0.15, 0, p)); set(r.rElbow, 'rx', L(-0.15, 0, p));
  } else if (phase < 0.65) {
    const p = (phase - 0.5) / 0.15;
    set(r.root, 'ry', 0.5); set(r.hips, 'py', 0.42);
    set(r.spine, 'rx', 1.28);
    set(r.lShoulder, 'rx', -1.28); set(r.rShoulder, 'rx', -1.28);
    set(r.lElbow, 'rx', L(0, -1.3, Math.sin(p * Math.PI)));
    set(r.rElbow, 'rx', L(0, -1.3, Math.sin(p * Math.PI)));
    set(r.lHip, 'rx', -1.28); set(r.rHip, 'rx', -1.28);
    set(r.lKnee, 'rx', 0); set(r.rKnee, 'rx', 0);
  } else {
    const p = (phase - 0.65) / 0.35;
    const jump = Math.sin(p * Math.PI);
    set(r.root, 'ry', L(0.5, 0, p)); set(r.hips, 'py', L(0.42, 0.78 + jump * 0.28, p));
    set(r.spine, 'rx', L(1.28, 0, p));
    set(r.lHip, 'rx', L(-1.28, 0, p)); set(r.rHip, 'rx', L(-1.28, 0, p));
    set(r.lKnee, 'rx', 0); set(r.rKnee, 'rx', 0);
    set(r.lShoulder, 'rx', L(-1.28, 0, p)); set(r.rShoulder, 'rx', L(-1.28, 0, p));
    set(r.lShoulder, 'rz', L(0.12, 1.3, jump)); set(r.rShoulder, 'rz', L(-0.12, -1.3, jump));
    set(r.lElbow, 'rx', -0.15); set(r.rElbow, 'rx', -0.15);
  }
}

function aLegRaise(t: number, r: Refs) {
  const c = S(t, 1.2);
  set(r.root,      'ry',  0.5);
  set(r.hips,      'py',  0.14);
  set(r.spine,     'rx',  1.57);
  set(r.lShoulder, 'rx', -1.57);
  set(r.rShoulder, 'rx', -1.57);
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx', -0.6);
  set(r.rElbow,    'rx', -0.6);
  set(r.lHip,      'rx',  L(-1.57, -0.15, c));
  set(r.rHip,      'rx',  L(-1.57, -0.15, c));
  set(r.lKnee,     'rx',  0);
  set(r.rKnee,     'rx',  0);
}

function aBicycle(t: number, r: Refs) {
  const osc = sin(t, 2.5);
  set(r.root,      'ry',  0.5);
  set(r.hips,      'py',  0.14);
  set(r.spine,     'rx',  1.3);
  set(r.lShoulder, 'rx', -0.9);
  set(r.rShoulder, 'rx', -0.9);
  set(r.lShoulder, 'rz',  0.3);
  set(r.rShoulder, 'rz', -0.3);
  set(r.lElbow,    'rx', -0.8);
  set(r.rElbow,    'rx', -0.8);
  set(r.lHip,      'rx',  L(-1.1, -0.2, (osc + 1) / 2));
  set(r.rHip,      'rx',  L(-1.1, -0.2, (-osc + 1) / 2));
  set(r.lKnee,     'rx',  L(0.6, 0, (osc + 1) / 2));
  set(r.rKnee,     'rx',  L(0.6, 0, (-osc + 1) / 2));
}

function aSidePlank(t: number, r: Refs) {
  const s = sin(t, 0.7) * 0.025;
  set(r.root,      'ry',  0.5);
  set(r.root,      'rz',  1.28 + s);
  set(r.hips,      'py',  0.42);
  set(r.lShoulder, 'rx',  0);
  set(r.lShoulder, 'rz', -1.28);
  set(r.lElbow,    'rx',  0);
  set(r.rShoulder, 'rx',  0);
  set(r.rShoulder, 'rz',  0.9);
  set(r.rElbow,    'rx',  0);
  set(r.lHip,      'rx',  0);
  set(r.rHip,      'rx',  0);
  set(r.lKnee,     'rx',  0);
  set(r.rKnee,     'rx',  0);
}

function aBridge(t: number, r: Refs) {
  const c = S(t, 1.1);
  set(r.root,      'ry',  0.5);
  set(r.hips,      'py',  L(0.14, 0.52, c));
  set(r.spine,     'rx',  L(1.57, 0.75, c));
  set(r.lHip,      'rx',  L(-1.57, -0.6, c));
  set(r.rHip,      'rx',  L(-1.57, -0.6, c));
  set(r.lKnee,     'rx',  L(1.1,  1.5, c));
  set(r.rKnee,     'rx',  L(1.1,  1.5, c));
  set(r.lShoulder, 'rx', -0.2);
  set(r.rShoulder, 'rx', -0.2);
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx', -0.6);
  set(r.rElbow,    'rx', -0.6);
}

function aBoatPose(t: number, r: Refs) {
  const c = S(t, 0.9);
  set(r.root,      'ry',  0.3);
  set(r.hips,      'py',  0.18);
  set(r.spine,     'rx',  L(0.75, 0.6, c));
  set(r.lHip,      'rx',  L(-0.85, -1.0, c));
  set(r.rHip,      'rx',  L(-0.85, -1.0, c));
  set(r.lKnee,     'rx',  L(0.4, 0.2, c));
  set(r.rKnee,     'rx',  L(0.4, 0.2, c));
  set(r.lShoulder, 'rx',  L(-0.75, -0.9, c));
  set(r.rShoulder, 'rx',  L(-0.75, -0.9, c));
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx',  0);
  set(r.rElbow,    'rx',  0);
}

function aWarriorIII(t: number, r: Refs) {
  const s = sin(t, 0.8) * 0.03;
  set(r.hips,      'py',  0.68);
  set(r.spine,     'rx',  1.42 + s);
  set(r.lHip,      'rx',  0.1);
  set(r.lKnee,     'rx', -0.1);
  set(r.rHip,      'rx', -1.42 - s);
  set(r.rKnee,     'rx',  0);
  set(r.lShoulder, 'rx', -1.42 - s);
  set(r.rShoulder, 'rx', -1.42 - s);
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx',  0);
  set(r.rElbow,    'rx',  0);
}

function aCraneStance(t: number, r: Refs) {
  const s = sin(t, 0.65) * 0.03;
  set(r.hips,      'py',  0.72 + s);
  set(r.spine,     'rx',  0.04);
  set(r.lHip,      'rx',  0); set(r.lKnee, 'rx', 0);
  set(r.rHip,      'rx', -0.95);
  set(r.rHip,      'rz',  0.52);
  set(r.rKnee,     'rx', -1.35);
  set(r.lShoulder, 'rz',  1.1); set(r.rShoulder, 'rz', -1.1);
  set(r.lShoulder, 'rx',  0);   set(r.rShoulder, 'rx',  0);
  set(r.lElbow,    'rx',  0);   set(r.rElbow,    'rx',  0);
}

function aWheelPose(t: number, r: Refs) {
  const c = S(t, 0.9);
  set(r.root,      'ry',  0.4);
  set(r.hips,      'py',  L(0.6, 0.86, c));
  set(r.spine,     'rx',  L(-1.42, -1.6, c));
  set(r.lHip,      'rx',  L(1.0, 0.8, c)); set(r.rHip, 'rx', L(1.0, 0.8, c));
  set(r.lKnee,     'rx',  L(-1.3, -1.1, c)); set(r.rKnee, 'rx', L(-1.3, -1.1, c));
  set(r.lShoulder, 'rx',  L(2.8, 2.6, c)); set(r.rShoulder, 'rx', L(2.8, 2.6, c));
  set(r.lShoulder, 'rz',  0.12); set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx', -1.5); set(r.rElbow, 'rx', -1.5);
}

function aDolphin(t: number, r: Refs) {
  const s = sin(t, 0.75) * 0.04;
  set(r.root,      'ry',  0.5);
  set(r.hips,      'py',  0.82 + s);
  set(r.spine,     'rx',  0.9);
  set(r.lHip,      'rx', -0.9); set(r.rHip, 'rx', -0.9);
  set(r.lKnee,     'rx',  0); set(r.rKnee, 'rx', 0);
  set(r.lShoulder, 'rx', -0.9); set(r.rShoulder, 'rx', -0.9);
  set(r.lShoulder, 'rz',  0.12); set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx', -1.42); set(r.rElbow, 'rx', -1.42);
}

function aHorseStance(t: number, r: Refs) {
  const s = sin(t, 0.6) * 0.02;
  set(r.hips,      'py',  0.52 + s);
  set(r.spine,     'rx',  0.08);
  set(r.lHip,      'rx',  0.3); set(r.lHip, 'rz', -0.45);
  set(r.rHip,      'rx',  0.3); set(r.rHip, 'rz',  0.45);
  set(r.lKnee,     'rx', -0.8); set(r.rKnee, 'rx', -0.8);
  set(r.lShoulder, 'rz',  0.3); set(r.rShoulder, 'rz', -0.3);
  set(r.lElbow,    'rx', -0.8); set(r.rElbow, 'rx', -0.8);
}

function aFrogJump(t: number, r: Refs) {
  const phase = (t % 2.0) / 2.0;
  if (phase < 0.35) {
    const p = phase / 0.35;
    set(r.hips, 'py', L(0.78, 0.4, p));
    set(r.lHip, 'rx', L(0, 0.95, p)); set(r.lHip, 'rz', L(0, -0.4, p));
    set(r.rHip, 'rx', L(0, 0.95, p)); set(r.rHip, 'rz', L(0,  0.4, p));
    set(r.lKnee, 'rx', L(0, -1.5, p)); set(r.rKnee, 'rx', L(0, -1.5, p));
    set(r.lShoulder, 'rx', L(0, -0.4, p)); set(r.rShoulder, 'rx', L(0, -0.4, p));
    set(r.lShoulder, 'rz', 0.12); set(r.rShoulder, 'rz', -0.12);
  } else {
    const p = (phase - 0.35) / 0.65;
    const jump = Math.sin(p * Math.PI);
    set(r.hips, 'py', L(0.4, 0.78, p) + jump * 0.35);
    set(r.lHip, 'rx', L(0.95, 0, p)); set(r.lHip, 'rz', L(-0.4, 0, p));
    set(r.rHip, 'rx', L(0.95, 0, p)); set(r.rHip, 'rz', L( 0.4, 0, p));
    set(r.lKnee, 'rx', L(-1.5, 0, p)); set(r.rKnee, 'rx', L(-1.5, 0, p));
    set(r.lShoulder, 'rx', L(-0.4, 0, p)); set(r.rShoulder, 'rx', L(-0.4, 0, p));
    set(r.lShoulder, 'rz', L(0.12, 1.4, jump)); set(r.rShoulder, 'rz', L(-0.12, -1.4, jump));
  }
}

function aFrontKick(t: number, r: Refs) {
  const osc = sin(t, 1.6);
  set(r.hips,      'py',  0.72);
  set(r.spine,     'rx',  0.08);
  // alternating kick
  set(r.lHip,      'rx',  L(-0.1, -1.3, (-osc + 1) / 2));
  set(r.lKnee,     'rx',  L(-0.1,  0.6, (osc + 1) / 2));
  set(r.rHip,      'rx',  L(-0.1, -1.3, (osc + 1) / 2));
  set(r.rKnee,     'rx',  L(-0.1,  0.6, (-osc + 1) / 2));
  // counter arm swing
  set(r.lShoulder, 'rx',  L(-0.4, 0.4, (osc + 1) / 2));
  set(r.rShoulder, 'rx',  L(-0.4, 0.4, (-osc + 1) / 2));
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx', -0.5);
  set(r.rElbow,    'rx', -0.5);
}

function aCalfRaise(t: number, r: Refs) {
  const c = S(t, 2.2);
  set(r.hips,      'py',  L(0.78, 0.86, c));
  set(r.lShoulder, 'rz',  0.12);
  set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx', -0.3);
  set(r.rElbow,    'rx', -0.3);
}

function aPikePushup(t: number, r: Refs) {
  const c = S(t, 1.5);
  set(r.root,      'ry',  0.5);
  set(r.hips,      'py',  L(0.72, 0.58, c));
  set(r.spine,     'rx',  L(1.1, 0.88, c));
  set(r.lHip,      'rx',  L(-1.1, -0.88, c)); set(r.rHip, 'rx', L(-1.1, -0.88, c));
  set(r.lKnee,     'rx',  0); set(r.rKnee, 'rx', 0);
  set(r.lShoulder, 'rx',  L(-1.1, -0.88, c)); set(r.rShoulder, 'rx', L(-1.1, -0.88, c));
  set(r.lShoulder, 'rz',  0.12); set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx',  L(-0.1, -1.3, c)); set(r.rElbow, 'rx', L(-0.1, -1.3, c));
}

function aJumpSquat(t: number, r: Refs) {
  const phase = (t % 2.2) / 2.2;
  if (phase < 0.3) {
    const p = phase / 0.3;
    set(r.hips, 'py', L(0.78, 0.44, p));
    set(r.spine, 'rx', L(0, 0.18, p));
    set(r.lHip, 'rx', L(0, 0.92, p)); set(r.rHip, 'rx', L(0, 0.92, p));
    set(r.lKnee, 'rx', L(0, -1.55, p)); set(r.rKnee, 'rx', L(0, -1.55, p));
    set(r.lShoulder, 'rx', L(0, -0.5, p)); set(r.rShoulder, 'rx', L(0, -0.5, p));
    set(r.lShoulder, 'rz', 0.12); set(r.rShoulder, 'rz', -0.12);
  } else if (phase < 0.6) {
    const p = (phase - 0.3) / 0.3;
    const jump = Math.sin(p * Math.PI);
    set(r.hips, 'py', L(0.44, 0.78, p) + jump * 0.38);
    set(r.spine, 'rx', L(0.18, 0, p));
    set(r.lHip, 'rx', L(0.92, -0.3, p)); set(r.rHip, 'rx', L(0.92, -0.3, p));
    set(r.lKnee, 'rx', L(-1.55, -0.3, p)); set(r.rKnee, 'rx', L(-1.55, -0.3, p));
    set(r.lShoulder, 'rz', L(0.12, 1.5, jump)); set(r.rShoulder, 'rz', L(-0.12, -1.5, jump));
    set(r.lShoulder, 'rx', L(-0.5, 0, p)); set(r.rShoulder, 'rx', L(-0.5, 0, p));
  } else {
    const p = (phase - 0.6) / 0.4;
    set(r.hips, 'py', L(0.78, 0.78, p));
    set(r.lHip, 'rx', L(-0.3, 0, p)); set(r.rHip, 'rx', L(-0.3, 0, p));
    set(r.lKnee, 'rx', L(-0.3, 0, p)); set(r.rKnee, 'rx', L(-0.3, 0, p));
    set(r.lShoulder, 'rz', L(1.5, 0.12, p)); set(r.rShoulder, 'rz', L(-1.5, -0.12, p));
  }
}

function aDragonStance(t: number, r: Refs) {
  const s = sin(t, 0.65) * 0.025;
  set(r.hips,      'py',  0.46 + s);
  set(r.spine,     'rx',  0.1);
  set(r.lHip,      'rx', -0.65); set(r.lHip, 'rz', -0.3);
  set(r.lKnee,     'rx',  0.4);
  set(r.rHip,      'rx',  0.9); set(r.rHip, 'rz',  0.3);
  set(r.rKnee,     'rx', -1.1);
  set(r.lShoulder, 'rx', -0.3); set(r.lShoulder, 'rz',  0.3);
  set(r.rShoulder, 'rx', -0.3); set(r.rShoulder, 'rz', -0.3);
  set(r.lElbow,    'rx', -0.6); set(r.rElbow, 'rx', -0.6);
}

function aCrowPose(t: number, r: Refs) {
  const s = sin(t, 0.65) * 0.02;
  set(r.root,      'ry',  0.4);
  set(r.hips,      'py',  0.52 + s);
  set(r.spine,     'rx',  0.9);
  set(r.lShoulder, 'rx', -0.9); set(r.rShoulder, 'rx', -0.9);
  set(r.lShoulder, 'rz',  0.12); set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx',  0); set(r.rElbow, 'rx', 0);
  set(r.lHip,      'rx',  0.6); set(r.lHip, 'rz', -0.4);
  set(r.rHip,      'rx',  0.6); set(r.rHip, 'rz',  0.4);
  set(r.lKnee,     'rx', -0.5); set(r.rKnee, 'rx', -0.5);
}

function aPincha(t: number, r: Refs) {
  const s = sin(t, 0.6) * 0.025;
  set(r.root,      'ry',  0.4);
  set(r.hips,      'py',  1.5 + s);
  set(r.spine,     'rx', -1.57);
  set(r.lHip,      'rx',  1.57); set(r.rHip, 'rx', 1.57);
  set(r.lKnee,     'rx',  0); set(r.rKnee, 'rx', 0);
  set(r.lShoulder, 'rx',  1.57); set(r.rShoulder, 'rx', 1.57);
  set(r.lShoulder, 'rz',  0.12); set(r.rShoulder, 'rz', -0.12);
  set(r.lElbow,    'rx', -1.57); set(r.rElbow, 'rx', -1.57);
}

// ─── Animation router ─────────────────────────────────────────────────────────
const ANIM_FN: Record<string, (t: number, r: Refs) => void> = {
  squat:            aSquat,
  jump_squat:       aJumpSquat,
  pushup:           aPushup,
  lunge:            aLunge,
  plank:            aPlank,
  side_plank:       aSidePlank,
  mountain_climber: aMountainClimber,
  burpee:           aBurpee,
  leg_raise:        aLegRaise,
  bicycle:          aBicycle,
  iron_bridge:      aBridge,
  boat_pose:        aBoatPose,
  warrior_iii:      aWarriorIII,
  crane_stance:     aCraneStance,
  wheel_pose:       aWheelPose,
  dolphin:          aDolphin,
  horse_stance:     aHorseStance,
  frog_jump:        aFrogJump,
  front_kick:       aFrontKick,
  calf_raise:       aCalfRaise,
  pike_pushup:      aPikePushup,
  dragon_stance:    aDragonStance,
  crow_pose:        aCrowPose,
  pincha:           aPincha,
  jumping_jack:     aJumpingJack,
};

// ─── 3D Mannequin Mesh ────────────────────────────────────────────────────────
function Mannequin({ animKey }: { animKey: string }) {
  const root      = useRef<THREE.Group>(null);
  const hips      = useRef<THREE.Group>(null);
  const spine     = useRef<THREE.Group>(null);
  const lShoulder = useRef<THREE.Group>(null);
  const rShoulder = useRef<THREE.Group>(null);
  const lElbow    = useRef<THREE.Group>(null);
  const rElbow    = useRef<THREE.Group>(null);
  const lHip      = useRef<THREE.Group>(null);
  const rHip      = useRef<THREE.Group>(null);
  const lKnee     = useRef<THREE.Group>(null);
  const rKnee     = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const refs: Refs = {
      root: root.current, hips: hips.current, spine: spine.current,
      lShoulder: lShoulder.current, rShoulder: rShoulder.current,
      lElbow: lElbow.current, rElbow: rElbow.current,
      lHip: lHip.current, rHip: rHip.current,
      lKnee: lKnee.current, rKnee: rKnee.current,
    };
    resetAll(refs);
    const fn = ANIM_FN[animKey] ?? aStand;
    fn(clock.getElapsedTime(), refs);
  });

  return (
    <group ref={root}>
      {/* Floor disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <primitive object={G.floor} />
        <primitive object={FLOOR} attach="material" />
      </mesh>

      {/* Hips pivot */}
      <group ref={hips} position={[0, 0.78, 0]}>
        {/* Hip block */}
        <mesh material={NAVY} castShadow>
          <primitive object={G.hips} />
        </mesh>

        {/* Spine group */}
        <group ref={spine}>
          {/* Torso */}
          <mesh position={[0, 0.31, 0]} material={NAVY} castShadow>
            <primitive object={G.torso} />
          </mesh>

          {/* Shoulder bar */}
          <mesh position={[0, 0.52, 0]} rotation={[0, 0, Math.PI / 2]} material={NAVY} castShadow>
            <primitive object={G.bar} />
          </mesh>

          {/* Shoulder joint dots */}
          <mesh position={[-0.22, 0.52, 0]} material={YELLOW} castShadow>
            <primitive object={G.joint} />
          </mesh>
          <mesh position={[0.22, 0.52, 0]} material={YELLOW} castShadow>
            <primitive object={G.joint} />
          </mesh>

          {/* Left shoulder → arm */}
          <group ref={lShoulder} position={[-0.22, 0.52, 0]}>
            <mesh position={[0, -0.14, 0]} material={NAVY} castShadow>
              <primitive object={G.uArm} />
            </mesh>
            <mesh position={[0, -0.28, 0]} material={YELLOW} castShadow>
              <primitive object={G.joint} />
            </mesh>
            <group ref={lElbow} position={[0, -0.28, 0]}>
              <mesh position={[0, -0.12, 0]} material={NAVY} castShadow>
                <primitive object={G.fArm} />
              </mesh>
            </group>
          </group>

          {/* Right shoulder → arm */}
          <group ref={rShoulder} position={[0.22, 0.52, 0]}>
            <mesh position={[0, -0.14, 0]} material={NAVY} castShadow>
              <primitive object={G.uArm} />
            </mesh>
            <mesh position={[0, -0.28, 0]} material={YELLOW} castShadow>
              <primitive object={G.joint} />
            </mesh>
            <group ref={rElbow} position={[0, -0.28, 0]}>
              <mesh position={[0, -0.12, 0]} material={NAVY} castShadow>
                <primitive object={G.fArm} />
              </mesh>
            </group>
          </group>

          {/* Neck + head */}
          <mesh position={[0, 0.63, 0]} material={NAVY} castShadow>
            <cylinderGeometry args={[0.055, 0.055, 0.1, 8]} />
          </mesh>
          <mesh position={[0, 0.75, 0]} material={NAVY} castShadow>
            <primitive object={G.head} />
          </mesh>
        </group>

        {/* Left hip → leg */}
        <group ref={lHip} position={[-0.11, -0.09, 0]}>
          <mesh position={[0, -0.175, 0]} material={NAVY} castShadow>
            <primitive object={G.thigh} />
          </mesh>
          <mesh position={[0, -0.35, 0]} material={YELLOW} castShadow>
            <primitive object={G.joint} />
          </mesh>
          <group ref={lKnee} position={[0, -0.35, 0]}>
            <mesh position={[0, -0.165, 0]} material={NAVY} castShadow>
              <primitive object={G.calf} />
            </mesh>
            <mesh position={[0.015, -0.36, 0.055]} material={NAVY} castShadow>
              <primitive object={G.foot} />
            </mesh>
          </group>
        </group>

        {/* Right hip → leg */}
        <group ref={rHip} position={[0.11, -0.09, 0]}>
          <mesh position={[0, -0.175, 0]} material={NAVY} castShadow>
            <primitive object={G.thigh} />
          </mesh>
          <mesh position={[0, -0.35, 0]} material={YELLOW} castShadow>
            <primitive object={G.joint} />
          </mesh>
          <group ref={rKnee} position={[0, -0.35, 0]}>
            <mesh position={[0, -0.165, 0]} material={NAVY} castShadow>
              <primitive object={G.calf} />
            </mesh>
            <mesh position={[-0.015, -0.36, 0.055]} material={NAVY} castShadow>
              <primitive object={G.foot} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

// ─── Scene wrapper (lighting + camera) ───────────────────────────────────────
function Scene({ animKey }: { animKey: string }) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[2, 4, 3]} intensity={0.9} castShadow />
      <directionalLight position={[-2, 1, -1]} intensity={0.25} />
      <Mannequin animKey={animKey} />
    </>
  );
}

// ─── Public component ─────────────────────────────────────────────────────────
interface Props {
  animKey: string;
  size?: number;
}

export default function Mannequin3D({ animKey, size = 200 }: Props) {
  return (
    <div style={{ width: size, height: size }}>
      <Canvas
        camera={{ position: [0, 1.1, 2.4], fov: 42 }}
        shadows
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene animKey={animKey} />
        </Suspense>
      </Canvas>
    </div>
  );
}
