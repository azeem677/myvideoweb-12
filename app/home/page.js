// "use client";

// const SHORTS = [
//   {
//     id: 1,
//     title: "Ocean Vibes 🌊",
//     url: "https://www.youtube.com/embed/lG5TxUZ-Oik", // ✅ embed link
//     thumbnail: "https://img.youtube.com/vi/lG5TxUZ-Oik/hqdefault.jpg",
//     duration: "0:45",
//   },
//   {
//     id: 2,
//     title: "Forest Sounds 🌲",
//     url: "https://www.youtube.com/embed/krNNtCI3vNU",
//     thumbnail: "https://img.youtube.com/vi/krNNtCI3vNU/hqdefault.jpg",
//     duration: "0:59",
//   },
//   {
//     id: 3,
//     title: "City Lights 🌆",
//     url: "https://www.youtube.com/embed/WX6W6ZCG-q0?t=5&feature=share",
//     thumbnail: "https://img.youtube.com/vi/VjX7UK1lU60/hqdefault.jpg",
//     duration: "1:10",
//   },
//   {
//     id: 4,
//     title: "Rain Sounds 🌧️",
//     url: "https://www.youtube.com/embed/346UoRz0xFs?t=5&feature=share",
//     thumbnail: "https://img.youtube.com/vi/pG0pCOEELhY/hqdefault.jpg",
//     duration: "0:52",
//   },
//    {
//     id: 5,
//     title: "Meri Ulfat Madine Se",
//     url: "https://www.youtube.com/embed/ME98w6Bgx-g",
//     thumbnail: "https://img.youtube.com/vi/ME98w6Bgx-g/hqdefault.jpg",
//     duration: "0:??",
//   },
//   {
//     id: 6,
//     title: "Beautiful Naat Cartoon",
//     url: "https://www.youtube.com/embed/v3F6EPE9IsY",
//     thumbnail: "https://img.youtube.com/vi/v3F6EPE9IsY/hqdefault.jpg",
//     duration: "0:??",
//   },
//   {
//     id: 7,
//     title: "Islamic Naat Vertical Short",
//     url: "https://www.youtube.com/embed/346UoRz0xFs",
//     thumbnail: "https://img.youtube.com/vi/346UoRz0xFs/hqdefault.jpg",
//     duration: "0:??",
//     start: 5, // Optional: start 5 seconds into the video
//   },

// ];

// export default function ShortsPage() {
//   return (
//     <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-black text-white">
//       {SHORTS.map((video) => (
//         <div
//           key={video.id}
//           className="h-screen w-full flex items-center justify-center snap-start relative"
//         >
//           {/* Iframe Video */}
//           <div className="relative w-[360px] h-[640px] bg-black">
//             <iframe
//               width="100%"
//               height="100%"
//               src={video.url}
//               title={video.title}
//               frameBorder="0"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//               className="rounded-xl"
//             ></iframe>
//           </div>

//           {/* Overlay Info */}
//           <div className="absolute bottom-10 left-4 text-lg font-semibold">
//             {video.title}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
 "use client";
import { useEffect } from "react";
const SHORTS = [
   {
    id: "lG5TxUZ-Oik",
    title: "Ocean Vibes 🌊",
    url: "https://www.youtube.com/embed/lG5TxUZ-Oik",
    thumbnail: "https://img.youtube.com/vi/lG5TxUZ-Oik/hqdefault.jpg",
    duration: "0:45",
  },
  {
    id: "krNNtCI3vNU",
    title: "Forest Sounds 🌲",
    url: "https://www.youtube.com/embed/krNNtCI3vNU",
    thumbnail: "https://img.youtube.com/vi/krNNtCI3vNU/hqdefault.jpg",
    duration: "0:59",
  },
  {
    id: "WX6W6ZCG-q0",
    title: "City Lights 🌆",
    url: "https://www.youtube.com/embed/WX6W6ZCG-q0",
    thumbnail: "https://img.youtube.com/vi/WX6W6ZCG-q0/hqdefault.jpg",
    duration: "1:10",
  },
  {
    id: "346UoRz0xFs",
    title: "Rain Sounds 🌧️",
    url: "https://www.youtube.com/embed/346UoRz0xFs",
    thumbnail: "https://img.youtube.com/vi/346UoRz0xFs/hqdefault.jpg",
    duration: "0:52",
  },
  {
    id: "ME98w6Bgx-g",
    title: "Meri Ulfat Madine Se",
    url: "https://www.youtube.com/embed/ME98w6Bgx-g",
    thumbnail: "https://img.youtube.com/vi/ME98w6Bgx-g/hqdefault.jpg",
    duration: "0:47",
  },
  {
    id: "v3F6EPE9IsY",
    title: "Beautiful Naat Cartoon",
    url: "https://www.youtube.com/embed/v3F6EPE9IsY",
    thumbnail: "https://img.youtube.com/vi/v3F6EPE9IsY/hqdefault.jpg",
    duration: "0:58",
  },
  {
    id: "VjX7UK1lU60",
    title: "Starry Night ✨",
    url: "https://www.youtube.com/embed/VjX7UK1lU60",
    thumbnail: "https://img.youtube.com/vi/VjX7UK1lU60/hqdefault.jpg",
    duration: "1:05",
  },
  {
    id: "pG0pCOEELhY",
    title: "Relaxing Stream 💧",
    url: "https://www.youtube.com/embed/pG0pCOEELhY",
    thumbnail: "https://img.youtube.com/vi/pG0pCOEELhY/hqdefault.jpg",
    duration: "0:54",
  },
  {
    id: "y6120QOlsfU",
    title: "Epic Beat Drop 🎵",
    url: "https://www.youtube.com/embed/y6120QOlsfU",
    thumbnail: "https://img.youtube.com/vi/y6120QOlsfU/hqdefault.jpg",
    duration: "0:48",
  },
  {
    id: "fRh_vgS2dFE",
    title: "Dance Moves 💃",
    url: "https://www.youtube.com/embed/fRh_vgS2dFE",
    thumbnail: "https://img.youtube.com/vi/fRh_vgS2dFE/hqdefault.jpg",
    duration: "1:12",
  },
  {
    id: "hY7m5jjJ9mM",
    title: "Funny Cat 🐱",
    url: "https://www.youtube.com/embed/hY7m5jjJ9mM",
    thumbnail: "https://img.youtube.com/vi/hY7m5jjJ9mM/hqdefault.jpg",
    duration: "0:42",
  },
  {
    id: "9bZkp7q19f0",
    title: "Gangnam Style 🎶",
    url: "https://www.youtube.com/embed/9bZkp7q19f0",
    thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
    duration: "1:20",
  },
  {
    id: "3JZ_D3ELwOQ",
    title: "Fast Cars 🚗",
    url: "https://www.youtube.com/embed/3JZ_D3ELwOQ",
    thumbnail: "https://img.youtube.com/vi/3JZ_D3ELwOQ/hqdefault.jpg",
    duration: "0:57",
  },
  {
    id: "2vjPBrBU-TM",
    title: "Chill Beats 🎧",
    url: "https://www.youtube.com/embed/2vjPBrBU-TM",
    thumbnail: "https://img.youtube.com/vi/2vjPBrBU-TM/hqdefault.jpg",
    duration: "1:03",
  },
  {
    id: "CevxZvSJLk8",
    title: "Nature Beauty 🌺",
    url: "https://www.youtube.com/embed/CevxZvSJLk8",
    thumbnail: "https://img.youtube.com/vi/CevxZvSJLk8/hqdefault.jpg",
    duration: "0:50",
  },
  {
    id: "tVj0ZTS4WF4",
    title: "Skyline Views 🌇",
    url: "https://www.youtube.com/embed/tVj0ZTS4WF4",
    thumbnail: "https://img.youtube.com/vi/tVj0ZTS4WF4/hqdefault.jpg",
    duration: "0:55",
  },
  {
    id: "uelHwf8o7_U",
    title: "Fireworks 🎆",
    url: "https://www.youtube.com/embed/uelHwf8o7_U",
    thumbnail: "https://img.youtube.com/vi/uelHwf8o7_U/hqdefault.jpg",
    duration: "0:46",
  },
  {
    id: "RgKAFK5djSk",
    title: "Peaceful Lake 🌅",
    url: "https://www.youtube.com/embed/RgKAFK5djSk",
    thumbnail: "https://img.youtube.com/vi/RgKAFK5djSk/hqdefault.jpg",
    duration: "1:00",
  },
  {
    id: "kJQP7kiw5Fk",
    title: "Street Dance 🔥",
    url: "https://www.youtube.com/embed/kJQP7kiw5Fk",
    thumbnail: "https://img.youtube.com/vi/kJQP7kiw5Fk/hqdefault.jpg",
    duration: "1:08",
  },
  {
    id: "OPf0YbXqDm0",
    title: "Sunny Day ☀️",
    url: "https://www.youtube.com/embed/OPf0YbXqDm0",
    thumbnail: "https://img.youtube.com/vi/OPf0YbXqDm0/hqdefault.jpg",
    duration: "0:51",
  },
]

export default function ShortsPage() {
  useEffect(() => {
    // Load YouTube API script once
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    let players = [];

    // Called automatically by YouTube API
    window.onYouTubeIframeAPIReady = () => {
      players = SHORTS.map((video) => {
        return new YT.Player(`player-${video.id}`, {
          events: {
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.PLAYING) {
                // Pause all other players
                players.forEach((p) => {
                  if (p.getIframe().id !== `player-${video.id}`) {
                    p.pauseVideo();
                  }
                });
              }
            },
          },
        });
      });
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-black">
      {SHORTS.map((video) => (
        <div
          key={video.id}
          className="h-screen w-full flex items-center justify-center snap-start relative"
        >
          {/* YouTube Short iframe */}
          <div className="relative w-[360px] h-[640px] bg-black">
            <iframe
              id={`player-${video.id}`}
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${video.id}?enablejsapi=1&autoplay=0&controls=0`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="absolute bottom-10 left-4 text-lg font-semibold text-white">
            {video.title}
          </div>
        </div>
      ))}
    </div>
  );
}
