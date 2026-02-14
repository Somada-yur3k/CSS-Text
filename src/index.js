/**
 * index.js
 */

import * as data from './config.json';
import { computeMaxChar } from './js/main';

const textCount = data.text.length;
const textPortrait = document.getElementById('text');

const title = document.createElement('title');
title.textContent = `${data.name} | CSS Text Portrait`;

document.head.appendChild(title);

const setText = () => {
  const maxChar = computeMaxChar();

  // apply correct repeat count to text
  textPortrait.textContent = `${data.text} `
    .repeat(Math.ceil(maxChar / textCount))
    .substring(0, maxChar + 1);
};

window.addEventListener('load', setText);

// dynamically set text on resize/zoom to ensure
// the entire viewport is covered with text
window.addEventListener('resize', setText);

// Floating Flowers Animation
function createFlowerSVG(color) {
  // Simple SVG flower shape
  return `<svg viewBox="0 0 40 40" width="40" height="40">
    <circle cx="20" cy="20" r="8" fill="${color}" />
    <ellipse cx="20" cy="8" rx="5" ry="8" fill="${color}" />
    <ellipse cx="20" cy="32" rx="5" ry="8" fill="${color}" />
    <ellipse cx="8" cy="20" rx="8" ry="5" fill="${color}" />
    <ellipse cx="32" cy="20" rx="8" ry="5" fill="${color}" />
    <ellipse cx="12" cy="12" rx="4" ry="6" fill="#fff" opacity="0.7" />
    <ellipse cx="28" cy="28" rx="4" ry="6" fill="#fff" opacity="0.7" />
  </svg>`;
}

function spawnFlower() {
  const container = document.getElementById('flowers-container');
  if (!container) return;
  const flower = document.createElement('div');
  flower.className = 'flower';
  // Random pastel color
  const colors = ['#FFB6C1', '#FFD700', '#ADFF2F', '#87CEFA', '#FF69B4', '#FFA07A', '#E0FFFF', '#E6E6FA'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  flower.innerHTML = createFlowerSVG(color);
  // Random horizontal position
  flower.style.left = Math.random() * 95 + 'vw';
  flower.style.top = '100vh';
  // Random animation duration
  flower.style.animationDuration = (6 + Math.random() * 4) + 's';
  // Random scale
  flower.style.transform = `scale(${0.8 + Math.random() * 0.6})`;
  container.appendChild(flower);
  // Remove after animation
  setTimeout(() => {
    flower.remove();
  }, 10000);
}

// Spawn flowers every 700ms
setInterval(spawnFlower, 700);

// Play background music on page load (handle autoplay restrictions)
window.addEventListener('DOMContentLoaded', () => {
  const bgMusic = document.getElementById('bg-music');
  if (bgMusic) {
    // Try to play immediately
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // If autoplay is blocked, play on first user interaction
        const resumeAudio = () => {
          bgMusic.play();
          window.removeEventListener('click', resumeAudio);
          window.removeEventListener('keydown', resumeAudio);
        };
        window.addEventListener('click', resumeAudio);
        window.addEventListener('keydown', resumeAudio);
      });
    }
  }
});
