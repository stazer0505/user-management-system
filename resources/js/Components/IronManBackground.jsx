import React, { useEffect, useRef } from 'react';

export default function IronManBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        let animationFrame;
        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();
        window.addEventListener('resize', resize);

        // -----------------------------------------
        // FUTURISTIC GEOMETRIC LINES
        // -----------------------------------------

        const lines = [];

        const createLine = (index) => {
            const horizontal = index % 2 === 0;

            let x;
            let y;

            if (horizontal) {
                x = Math.random() * width;
                y = Math.random() * height;
            } else {
                x = Math.random() * width;
                y = Math.random() * height;
            }

            const length = 80 + Math.random() * 260;

            return {
                x,
                y,
                length,
                speed: 0.15 + Math.random() * 0.5,
                thickness: 0.5 + Math.random() * 1.3,
                opacity: 0.15 + Math.random() * 0.35,
                horizontal,
                direction: Math.random() > 0.5 ? 1 : -1,
                angle:
                    Math.random() > 0.5
                        ? 0
                        : Math.PI / 2,
            };
        };

        for (let i = 0; i < 35; i++) {
            lines.push(createLine(i));
        }

        // -----------------------------------------
        // CIRCUIT PATHS
        // -----------------------------------------

        const circuits = [];

        const createCircuit = () => {
            const startX = Math.random() * width;
            const startY = Math.random() * height;

            const points = [
                { x: startX, y: startY },
                {
                    x: startX + 40 + Math.random() * 100,
                    y: startY,
                },
                {
                    x: startX + 40 + Math.random() * 100,
                    y: startY + 30 + Math.random() * 90,
                },
                {
                    x: startX + 120 + Math.random() * 160,
                    y: startY + 30 + Math.random() * 90,
                },
            ];

            return {
                points,
                progress: Math.random(),
                speed: 0.0015 + Math.random() * 0.003,
            };
        };

        for (let i = 0; i < 22; i++) {
            circuits.push(createCircuit());
        }

        // -----------------------------------------
        // GLOWING NODES
        // -----------------------------------------

        const nodes = [];

        for (let i = 0; i < 45; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: 1 + Math.random() * 2,
                pulse: Math.random() * Math.PI * 2,
                speed: 0.015 + Math.random() * 0.025,
            });
        }

        // -----------------------------------------
        // HEXAGON GEOMETRY
        // -----------------------------------------

        const hexagons = [];

        for (let i = 0; i < 12; i++) {
            hexagons.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: 15 + Math.random() * 45,
                rotation: Math.random() * Math.PI,
                speed: (Math.random() - 0.5) * 0.002,
                opacity: 0.08 + Math.random() * 0.15,
            });
        }

        // -----------------------------------------
        // SCANNING LINE
        // -----------------------------------------

        let scanY = -100;

        // -----------------------------------------
        // DRAW HEXAGON
        // -----------------------------------------

        const drawHexagon = (hex) => {
            ctx.save();

            ctx.translate(hex.x, hex.y);
            ctx.rotate(hex.rotation);

            ctx.beginPath();

            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI / 3) * i;

                const x =
                    Math.cos(angle) * hex.size;

                const y =
                    Math.sin(angle) * hex.size;

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }

            ctx.closePath();

            ctx.strokeStyle = `rgba(0, 220, 255, ${hex.opacity})`;
            ctx.lineWidth = 1;

            ctx.shadowColor = 'rgba(0, 220, 255, 0.5)';
            ctx.shadowBlur = 8;

            ctx.stroke();

            ctx.restore();
        };

        // -----------------------------------------
        // DRAW CIRCUIT
        // -----------------------------------------

        const drawCircuit = (circuit) => {
            const points = circuit.points;

            ctx.beginPath();

            points.forEach((point, index) => {
                if (index === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }
            });

            ctx.strokeStyle = 'rgba(0, 200, 255, 0.16)';
            ctx.lineWidth = 1;

            ctx.shadowColor = 'rgba(0, 200, 255, 0.4)';
            ctx.shadowBlur = 5;

            ctx.stroke();

            // Connection nodes
            points.forEach((point) => {
                ctx.beginPath();

                ctx.arc(
                    point.x,
                    point.y,
                    2,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    'rgba(0, 230, 255, 0.45)';

                ctx.shadowColor =
                    'rgba(0, 230, 255, 0.8)';

                ctx.shadowBlur = 8;

                ctx.fill();
            });

            // Moving light along the circuit
            const totalSegments = points.length - 1;

            const current =
                (circuit.progress * totalSegments) %
                totalSegments;

            const segmentIndex = Math.floor(current);

            const segmentProgress =
                current - segmentIndex;

            const start =
                points[segmentIndex];

            const end =
                points[segmentIndex + 1];

            if (start && end) {
                const x =
                    start.x +
                    (end.x - start.x) *
                        segmentProgress;

                const y =
                    start.y +
                    (end.y - start.y) *
                        segmentProgress;

                ctx.beginPath();

                ctx.arc(
                    x,
                    y,
                    3,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    'rgba(0, 255, 255, 0.95)';

                ctx.shadowColor =
                    'rgba(0, 255, 255, 1)';

                ctx.shadowBlur = 15;

                ctx.fill();
            }

            circuit.progress += circuit.speed;

            if (circuit.progress > 1) {
                circuit.progress = 0;
            }
        };

        // -----------------------------------------
        // ANIMATION
        // -----------------------------------------

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Dark futuristic background
            ctx.fillStyle = '#02080c';
            ctx.fillRect(0, 0, width, height);

            // -------------------------------------
            // SUBTLE GRID
            // -------------------------------------

            ctx.lineWidth = 0.5;

            const gridSize = 55;

            for (
                let x = 0;
                x < width;
                x += gridSize
            ) {
                ctx.beginPath();

                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);

                ctx.strokeStyle =
                    'rgba(0, 170, 200, 0.045)';

                ctx.stroke();
            }

            for (
                let y = 0;
                y < height;
                y += gridSize
            ) {
                ctx.beginPath();

                ctx.moveTo(0, y);
                ctx.lineTo(width, y);

                ctx.strokeStyle =
                    'rgba(0, 170, 200, 0.045)';

                ctx.stroke();
            }

            // -------------------------------------
            // GEOMETRIC MOVING LINES
            // -------------------------------------

            lines.forEach((line) => {
                ctx.save();

                ctx.translate(line.x, line.y);
                ctx.rotate(line.angle);

                const gradient =
                    ctx.createLinearGradient(
                        0,
                        0,
                        line.length,
                        0
                    );

                gradient.addColorStop(
                    0,
                    'rgba(0, 220, 255, 0)'
                );

                gradient.addColorStop(
                    0.5,
                    `rgba(0, 220, 255, ${line.opacity})`
                );

                gradient.addColorStop(
                    1,
                    'rgba(0, 220, 255, 0)'
                );

                ctx.beginPath();

                ctx.moveTo(0, 0);
                ctx.lineTo(line.length, 0);

                ctx.strokeStyle = gradient;
                ctx.lineWidth = line.thickness;

                ctx.shadowColor =
                    'rgba(0, 220, 255, 0.7)';

                ctx.shadowBlur = 10;

                ctx.stroke();

                ctx.restore();

                if (line.horizontal) {
                    line.x +=
                        line.speed *
                        line.direction;

                    if (
                        line.x >
                        width + line.length
                    ) {
                        line.x = -line.length;
                    }

                    if (
                        line.x <
                        -line.length
                    ) {
                        line.x = width;
                    }
                } else {
                    line.y +=
                        line.speed *
                        line.direction;

                    if (
                        line.y >
                        height + line.length
                    ) {
                        line.y = -line.length;
                    }

                    if (
                        line.y <
                        -line.length
                    ) {
                        line.y = height;
                    }
                }
            });

            // -------------------------------------
            // CIRCUITS
            // -------------------------------------

            circuits.forEach(drawCircuit);

            // -------------------------------------
            // HEXAGONS
            // -------------------------------------

            hexagons.forEach((hex) => {
                hex.rotation += hex.speed;
                drawHexagon(hex);
            });

            // -------------------------------------
            // GLOWING NODES
            // -------------------------------------

            nodes.forEach((node) => {
                node.pulse += node.speed;

                const pulse =
                    Math.sin(node.pulse) * 0.5 + 0.5;

                ctx.beginPath();

                ctx.arc(
                    node.x,
                    node.y,
                    node.radius +
                        pulse * 1.5,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    `rgba(0, 230, 255, ${
                        0.15 + pulse * 0.4
                    })`;

                ctx.shadowColor =
                    'rgba(0, 230, 255, 0.9)';

                ctx.shadowBlur =
                    8 + pulse * 8;

                ctx.fill();
            });

            // -------------------------------------
            // SCANNING EFFECT
            // -------------------------------------

            scanY += 0.45;

            if (scanY > height + 100) {
                scanY = -100;
            }

            const scanGradient =
                ctx.createLinearGradient(
                    0,
                    scanY - 35,
                    0,
                    scanY + 35
                );

            scanGradient.addColorStop(
                0,
                'rgba(0, 220, 255, 0)'
            );

            scanGradient.addColorStop(
                0.5,
                'rgba(0, 220, 255, 0.035)'
            );

            scanGradient.addColorStop(
                1,
                'rgba(0, 220, 255, 0)'
            );

            ctx.fillStyle = scanGradient;

            ctx.fillRect(
                0,
                scanY - 35,
                width,
                70
            );

            animationFrame =
                requestAnimationFrame(animate);
        };

        animate();

        // -----------------------------------------
        // CLEANUP
        // -----------------------------------------

        return () => {
            cancelAnimationFrame(animationFrame);
            window.removeEventListener(
                'resize',
                resize
            );
        };
    }, []);

    return (
        <div className="jarvis-background">
            <canvas
                ref={canvasRef}
                className="jarvis-canvas"
            />

            <div className="jarvis-vignette" />
            <div className="jarvis-scanlines" />
        </div>
    );
}