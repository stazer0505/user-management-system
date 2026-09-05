import { useEffect, useState } from 'react';

export default function JavaiCursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [visible, setVisible] = useState(false);
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
    document.body.classList.add('javai-cursor-active');

    const moveCursor = (e) => {
        setPosition({
            x: e.clientX,
            y: e.clientY,
        });

        setVisible(true);

        const target = e.target;

        setHovering(
            target.closest(
                'a, button, input, textarea, select, [role="button"]'
            ) !== null
        );
    };

    const hideCursor = () => {
        setVisible(false);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseout', hideCursor);

    return () => {
        document.body.classList.remove('javai-cursor-active');
        window.removeEventListener('mousemove', moveCursor);
        window.removeEventListener('mouseout', hideCursor);
    };
}, []);

    return (
        <div
            className={`javai-cursor ${visible ? 'visible' : ''} ${
                hovering ? 'javai-cursor-hover' : ''
            }`}
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
            }}
        >
            <div className="javai-cursor-ring"></div>
            <div className="javai-cursor-dot"></div>

            <span className="javai-cursor-label">
                JAVAI
            </span>
        </div>
    );
}