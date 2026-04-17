import React, { useEffect, useRef, useState } from "react";
import duckLeft from "../assets/duck-left.gif";
import duckRight from "../assets/duck-right.gif";
import dog1 from "../assets/dog-duck1.png";
import dog2 from "../assets/dog-duck2.png";
import duckShotSoundFile from "../assets/duck-shot.mp3";
import dogScoreSoundFile from "../assets/dog-score.mp3";
import bg from "../assets/duckhunt-bg-4k.png";
import target from "../assets/target.png";
import { useNavigate } from "react-router-dom";
const DuckHunt = () => {
  const gameRef = useRef(null);
  const [score, setScore] = useState(0);
const navigate = useNavigate();
  const ducksRef = useRef([]);

  const duckWidth = 96;
  const duckHeight = 93;
  const velocity = 5;

  const gameWidth = window.innerWidth;
  const gameHeight = (window.innerHeight * 3) / 4;

  // 🎯 Random position
  const randomPosition = (limit) => Math.floor(Math.random() * limit);

  // 🦆 Add Ducks
  const addDucks = () => {
    const container = gameRef.current;
    ducksRef.current = [];

    const duckCount = Math.floor(Math.random() * 2) + 1;

    for (let i = 0; i < duckCount; i++) {
      const img = document.createElement("img");
      const isLeft = Math.random() > 0.5;

      img.src = isLeft ? duckLeft : duckRight;
      img.width = duckWidth;
      img.height = duckHeight;
      img.style.position = "absolute";
      img.style.cursor = "crosshair";

      let duck = {
        el: img,
        x: randomPosition(gameWidth - duckWidth),
        y: randomPosition(gameHeight - duckHeight),
        vx: isLeft ? -velocity : velocity,
        vy: velocity,
      };

      img.style.left = `${duck.x}px`;
      img.style.top = `${duck.y}px`;

      // 🔫 Shoot handler
      img.onclick = () => {
        new Audio(duckShotSoundFile).play();

        setScore((prev) => prev + 1);
        container.removeChild(img);

        ducksRef.current = ducksRef.current.filter(
          (d) => d.el !== img
        );

        if (ducksRef.current.length === 0) {
          addDog(duckCount);
        }
      };

      container.appendChild(img);
      ducksRef.current.push(duck);
    }
  };

  // 🐕 Dog animation
  const addDog = (duckCount) => {
    const container = gameRef.current;

    const dog = document.createElement("img");
    dog.src = duckCount === 1 ? dog1 : dog2;
    dog.style.position = "absolute";
    dog.style.bottom = "0";
    dog.style.left = "50%";
    dog.style.transform = "translateX(-50%)";

    new Audio(dogScoreSoundFile).play();

    container.appendChild(dog);

    setTimeout(() => {
      container.removeChild(dog);
      addDucks();
    }, 3000);
  };

  // 🎮 Game Loop
  const moveDucks = () => {
    ducksRef.current.forEach((duck) => {
      duck.x += duck.vx;
      duck.y += duck.vy;

      if (duck.x <= 0 || duck.x + duckWidth >= gameWidth) {
        duck.vx *= -1;
        duck.el.src = duck.vx < 0 ? duckLeft : duckRight;
      }

      if (duck.y <= 0 || duck.y + duckHeight >= gameHeight) {
        duck.vy *= -1;
      }

      duck.el.style.left = `${duck.x}px`;
      duck.el.style.top = `${duck.y}px`;
    });
  };

  useEffect(() => {
    const interval = setInterval(moveDucks, 1000 / 60);
    const timeout = setTimeout(addDucks, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <section
  ref={gameRef}
  className="relative w-screen h-screen overflow-hidden  bg-cover bg-center"
 style={{
  backgroundImage: `url(${bg})`,
  cursor: `url(${target}), auto`,
}}
>
    <button
  onClick={() => navigate("/")}
  className="absolute top-5 right-5 z-50 bg-black/70 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
>
  Exit
</button>
      {/* Score */}
      <div className="absolute top-5 left-5 text-white text-3xl font-bold select-none">
        {score}
      </div>
    </section>
  );
};

export default DuckHunt;