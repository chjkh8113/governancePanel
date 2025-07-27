// This script generates a placeholder company logo
// Run with: node src/scripts/generatePlaceholderLogo.js

const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

function generatePlaceholderLogo() {
  // Create a canvas
  const width = 200;
  const height = 60;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#3B82F6'; // Blue color similar to the theme
  ctx.fillRect(0, 0, width, height);

  // Add rounded corners effect
  ctx.globalCompositeOperation = 'destination-in';
  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, 8);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  // Add text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LOGO', width / 2, height / 2);

  // Save as PNG
  const outputPath = path.join(__dirname, '..', 'assets', 'images', 'company-logo.png');
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, buffer);
  
  console.log('Placeholder logo generated at:', outputPath);
}

// For browsers that don't support roundRect
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    this.beginPath();
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
    return this;
  };
}

generatePlaceholderLogo();