// "use client";
// import Header from "@/app/component/header";
// import VIDEOS from "@/app/untils/data";
// import Link from "next/link";

// export default function VideoPage({ params }) {
//   const video = VIDEOS.find((v) => v.id === params.id);
//   const playlist = VIDEOS.filter((v) => v.id !== params.id);

//   if (!video) return <div className="p-6">Video not found!</div>;

//   return (
//     <div>
//        <Header/>
//     <div className="flex mt-[100px] flex-col lg:flex-row pt-6 md:p-6 gap-6">
     
//       {/* Main Video */}
//       <div className="flex-1 md:ml-10 justify-end">
//         <div className="w-full md:h-[450px] h-[300px]  md:w-[90%]   md:rounded-xl overflow-hidden shadow-md">
//           <iframe
//             src={video.url}
//             title={video.title}
//             className="w-full h-full"
//             frameborder="0"
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//             allowFullScreen
//           ></iframe>
//         </div>
//         <h1 className="mt-4 ml-2 text-lg font-bold">{video.title}</h1>
//       </div>

//       {/* Playlist */}
//       <aside className="w-full lg:w-90 flex flex-col gap-4">
//         <h2 className="font-semibold ml-2">Up Next</h2>
//         {playlist.map((v) => (
//           <Link
//             key={v.id}
//             href={`/video/${v.id}`}
//             className="flex gap-2 hover:bg-gray-100 p-2 rounded-lg transition"
//           >
//             <img
//               src={v.thumbnail}
//               alt={v.title}
//               className="w-32 h-20 object-cover rounded-md"
//             />
//             <div>
//               <h3 className="text-sm font-medium">{v.title}</h3>
//               <p className="text-xs text-gray-500">{v.duration}</p>
//             </div>
//           </Link>
//         ))}
//       </aside>
//     </div>
//     </div>
//   );
// }
// app/video/[id]/page.js
import Header from "@/app/component/header";
import VIDEOS from "@/app/untils/data";
import Link from "next/link";

export async function generateStaticParams() {
  return VIDEOS.map((v) => ({ id: v.id }));
}

export default function VideoPage({ params }) {
  const video = VIDEOS.find((v) => v.id === params.id);
  const playlist = VIDEOS.filter((v) => v.id !== params.id);

  if (!video) return <div className="p-6">Video not found!</div>;

  return (
    <div>
      <Header />
      <div className="flex mt-[100px] flex-col lg:flex-row pt-6 md:p-6 gap-6">
        {/* Main Video */}
        <div className="flex-1 md:ml-10 justify-end">
          <div className="w-full md:h-[450px] h-[300px] md:w-[90%] md:rounded-xl overflow-hidden shadow-md">
            <iframe
              src={video.url}
              title={video.title}
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <h1 className="mt-4 ml-2 text-lg font-bold">{video.title}</h1>
        </div>

        {/* Playlist */}
        <aside className="w-full lg:w-90 flex flex-col gap-4">
          <h2 className="font-semibold ml-2">Up Next</h2>
          {playlist.map((v) => (
            <Link
              key={v.id}
              href={`/video/${v.id}`}
              className="flex gap-2 hover:bg-gray-100 p-2 rounded-lg transition"
            >
              <img
                src={v.thumbnail}
                alt={v.title}
                className="w-32 h-20 object-cover rounded-md"
              />
              <div>
                <h3 className="text-sm font-medium">{v.title}</h3>
                <p className="text-xs text-gray-500">{v.duration}</p>
              </div>
            </Link>
          ))}
        </aside>
      </div>
    </div>
  );
}
