'use client';

import Image from 'next/image';

// Each book: which image, size, starting position, animation duration & delay, rotation range
const BOOKS = [
  {
    src: '/book-red.png',
    alt: 'Floating red book',
    size: 110,
    style: {
      top: '8%',
      left: '2%',
      animationDuration: '7s',
      animationDelay: '0s',
      '--rot-start': '-12deg',
      '--rot-end': '-6deg',
    },
  },
  {
    src: '/book-navy.png',
    alt: 'Floating navy book',
    size: 90,
    style: {
      top: '22%',
      right: '3%',
      animationDuration: '9s',
      animationDelay: '1.5s',
      '--rot-start': '10deg',
      '--rot-end': '18deg',
    },
  },
  {
    src: '/book-green.png',
    alt: 'Floating green book',
    size: 100,
    style: {
      bottom: '18%',
      left: '1.5%',
      animationDuration: '8s',
      animationDelay: '3s',
      '--rot-start': '-8deg',
      '--rot-end': '2deg',
    },
  },
  {
    src: '/book-gold.png',
    alt: 'Floating gold book',
    size: 85,
    style: {
      bottom: '10%',
      right: '2%',
      animationDuration: '10s',
      animationDelay: '0.8s',
      '--rot-start': '14deg',
      '--rot-end': '6deg',
    },
  },
  {
    src: '/book-red.png',
    alt: 'Floating red book 2',
    size: 70,
    style: {
      top: '55%',
      left: '0.5%',
      animationDuration: '11s',
      animationDelay: '2s',
      '--rot-start': '-5deg',
      '--rot-end': '-14deg',
    },
  },
  {
    src: '/book-navy.png',
    alt: 'Floating navy book 2',
    size: 75,
    style: {
      top: '68%',
      right: '1%',
      animationDuration: '8.5s',
      animationDelay: '4s',
      '--rot-start': '6deg',
      '--rot-end': '16deg',
    },
  },
];

export default function FloatingBooks() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[2] pointer-events-none overflow-hidden"
    >
      {BOOKS.map((book, i) => (
        <div
          key={i}
          className="absolute floating-book"
          style={book.style as React.CSSProperties}
        >
          <Image
            src={book.src}
            alt={book.alt}
            width={book.size}
            height={book.size * 1.35}
            className="select-none drop-shadow-2xl"
            style={{ opacity: 0.18 }}
          />
        </div>
      ))}
    </div>
  );
}
