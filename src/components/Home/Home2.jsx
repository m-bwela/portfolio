import React from 'react';
import Typewriter from 'typewriter-effect';
import './Home2.css';

export default function Home2() {
    return (
        <div className="typewriter-container">
        <Typewriter
            options={{
                strings: [
                    'Full Stack Developer',
                    'React & Node.js Engineer',
                    'CS Student',
                    'Open Source Contributor',
                    'Problem Solver',
                ],
                autoStart: true,
                loop: true,
                deleteSpeed: 50,
                cursor: '|',
                delay: 75,
            }}
        />
        </div>
    );
}