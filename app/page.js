// "use client";
// import { useRouter } from "next/navigation";
// import Header from "./component/header";
// import VIDEOS from "./untils/data";
// import { useState } from "react";

// export default function YouTubeHome() {
//   const router = useRouter();
//   const [search, setSearch] = useState("");

//   // filter videos based on search input
//   const filteredVideos = VIDEOS.filter((video) =>
//     video.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex flex-col">
//       <Header onSearch={setSearch} />

//       {/* Video Grid */}
//       {filteredVideos.length === 0 ? (
//         <div>
//         <main className="p-6 grid mt-[100px] gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
//           {VIDEOS.map((video) => (
//             <div
//               key={video.id}
//               className="cursor-pointer rounded-xl overflow-hidden shadow-md  transition"
//               onClick={() => router.push(`/video/${video.id}`)}
//             >
//               <img
//                 src={video.thumbnail}
//                 alt={video.title}
//                 className="w-full aspect-video object-cover"
//               />
//               <div className="p-2">
//                 <h2 className="text-sm font-semibold">{video.title}</h2>
//                 <p className="text-xs text-gray-500">{video.duration}</p>
//               </div>
//             </div>
//           ))}
//         </main>
//         </div>
//       ) : (
        
//         filteredVideos.map((video) => (
//          <main className="p-6 grid mt-[100px] gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
//            <div
//               key={video.id}
//               className="cursor-pointer rounded-xl overflow-hidden shadow-md  transition"
//               onClick={() => router.push(`/video/${video.id}`)}
//             >
//               <img
//                 src={video.thumbnail}
//                 alt={video.title}
//                 className="w-full aspect-video object-cover"
//               />
//               <div className="p-2">
//                 <h2 className="text-sm font-semibold">{video.title}</h2>
//                 <p className="text-xs text-gray-500">{video.duration}</p>
//               </div>
//             </div></main>
           
//         ))
//       )}
//     </div>
   
//   );
// }
"use client";
import { useRouter } from "next/navigation";
import Header from "./component/header";
import VIDEOS from "./untils/data";
import { useState } from "react";

export default function YouTubeHome() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  // filter videos based on search input
  const filteredVideos = VIDEOS.filter((video) =>
    video.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col">
      <Header onSearch={setSearch} />

      {/* Video Grid */}
      <main className="p-6 mt-[100px] grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
        {filteredVideos.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            No videos found
          </p>
        ) : (
          filteredVideos.map((video) => (
            <div
              key={video.id}
              className="cursor-pointer rounded-xl overflow-hidden shadow-md transition"
              onClick={() => router.push(`/video/${video.id}`)}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full aspect-video object-cover"
              />
              <div className="p-2">
                <h2 className="text-sm font-semibold">{video.title}</h2>
                <p className="text-xs text-gray-500">{video.duration}</p>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}
