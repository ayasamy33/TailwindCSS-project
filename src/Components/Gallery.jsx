import { gallery1,gallery2, gallery3, gallery4, gallery5, gallery6 } from "../assets"
const Gallery = () => {
    const Images = [
        { id: 1, img: gallery1 },
        { id: 2, img: gallery2 },
        { id: 3, img: gallery3 },
        { id: 4, img: gallery4 },
        { id: 5, img: gallery5 },
        { id: 6, img: gallery6 },
    ];
  return (
    <div>
      <div className="container mx-auto text-white flex flex-col justify-center mb-10">
        <div className="flex flex-col items-center gap-3 my-10">
          <h1 className="font-bold text-3xl">Gallery</h1>
          <div className="bg-orange-400 w-[100px] h-[2px]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Images.map((img)=>(
                <div key={img.id} className="overflow-hidden rounded-lg">
                    <img className="w-full h-full object-cover hover:scale-105 transition duration-300" src={img.img} />
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery