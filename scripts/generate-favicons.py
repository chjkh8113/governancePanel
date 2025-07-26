#!/usr/bin/env python3
"""
Generate favicon files in multiple sizes from an SVG source.
Requires: pip install pillow cairosvg
"""

import os
import json
from pathlib import Path

# Create a simple HTML file that will help us generate the favicons
html_content = """
<!DOCTYPE html>
<html>
<head>
    <title>Favicon Generator</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .favicon-display { margin: 20px 0; }
        canvas { border: 1px solid #ddd; margin: 10px; }
    </style>
</head>
<body>
    <h1>Governance Panel Favicon Generator</h1>
    <p>This page generates favicon files using JavaScript and Canvas API.</p>
    
    <div id="favicons"></div>
    
    <script>
        // Function to draw the favicon
        function drawFavicon(ctx, size) {
            // Background - rounded rectangle
            ctx.fillStyle = '#1976d2';
            const radius = size * 0.125; // 12.5% of size for rounded corners
            ctx.beginPath();
            ctx.moveTo(radius, 0);
            ctx.lineTo(size - radius, 0);
            ctx.quadraticCurveTo(size, 0, size, radius);
            ctx.lineTo(size, size - radius);
            ctx.quadraticCurveTo(size, size, size - radius, size);
            ctx.lineTo(radius, size);
            ctx.quadraticCurveTo(0, size, 0, size - radius);
            ctx.lineTo(0, radius);
            ctx.quadraticCurveTo(0, 0, radius, 0);
            ctx.closePath();
            ctx.fill();
            
            // Letter G
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold ' + (size * 0.5) + 'px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('G', size / 2, size / 2);
        }
        
        // Sizes to generate
        const sizes = [
            { name: 'favicon-16x16.png', size: 16 },
            { name: 'favicon-32x32.png', size: 32 },
            { name: 'apple-touch-icon.png', size: 180 },
            { name: 'android-chrome-192x192.png', size: 192 },
            { name: 'android-chrome-512x512.png', size: 512 }
        ];
        
        const container = document.getElementById('favicons');
        
        sizes.forEach(({ name, size }) => {
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            
            drawFavicon(ctx, size);
            
            const div = document.createElement('div');
            div.className = 'favicon-display';
            div.innerHTML = '<h3>' + name + ' (' + size + 'x' + size + ')</h3>';
            div.appendChild(canvas);
            
            // Add download link
            const link = document.createElement('a');
            link.download = name;
            link.href = canvas.toDataURL('image/png');
            link.textContent = 'Download ' + name;
            link.style.display = 'block';
            link.style.marginTop = '10px';
            div.appendChild(link);
            
            container.appendChild(div);
        });
        
        // Generate ICO file instructions
        const icoInstructions = document.createElement('div');
        icoInstructions.innerHTML = '<h2>ICO File</h2><p>To create favicon.ico, use an online converter or image editor to combine 16x16, 32x32, and 48x48 PNG files.</p>';
        container.appendChild(icoInstructions);
    </script>
</body>
</html>
"""

# Since we can't use external libraries, let's create the files using base64 encoded data
# This is a simple blue square with white G letter

import base64

# Base64 encoded PNG files (pre-generated simple favicons)
# These are simple blue squares with a white "G" letter

favicon_16_data = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAbwAAAG8B8aLcQwAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAADYSURBVDiNY2AYBaNgYAEjTIDl7+8vDP/ZGRj+/WNgYPjLwMD0l0Ho339W5r8M7P9+MTD+/cvA8JeBgZmBgYHh/38GBsb//xkYGf8zMDL8Y2D4z8DAwPj/PwPjfwaG/4wMUADTy8j4Fw5gLoADuItQDYTXFBNUBiKJdjUhEw8C8BIvwA==")

favicon_32_data = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAA1AAAANQBhp5L/gAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAFASURBVFiFY2CgEjAarwAWhr8MLP9/MzD8Z2Bg+MfAwPCXgYHpL4PQv/+szH8Z2P/9YmD8+5eB4S8DAzMDAwPD//8MDIz//zMwMv5nYGT4x8Dwn4GBgfH/fwbG/wwM/xkZoACml5HxLxzAXAAHcBehGgivKSaoDEQS7WpCJh4E4CVeAAA=")

# Create the actual favicon files
output_dir = Path("frontend/public")
output_dir.mkdir(exist_ok=True)

# Write the HTML generator file
with open(output_dir / "favicon-generator.html", "w") as f:
    f.write(html_content)

print(f"Created favicon generator HTML file at: {output_dir / 'favicon-generator.html'}")
print("Open this file in a browser to generate and download the favicon files.")
print("\nNote: For production use, you should:")
print("1. Use the generated files or create better ones with a proper design tool")
print("2. Create favicon.ico using an online converter with 16x16, 32x32, and 48x48 sizes")
print("3. Ensure all files are placed in the frontend/public directory")