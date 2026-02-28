import { img1, img2, img3, img4, imgHero, img5 } from "../assets";
const Menu = () => {
    const Data = [
        {
            id: 1,
            title: "Hot Beverages",
            desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
            img: img1,
        },
        {
            id: 2,
            title: "Hot Beverages",
            desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
            img: img2,
        },
        {
            id: 3,
            title: "Hot Beverages",
            desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
            img: img3,
        },
        {
            id: 4,
            title: "Hot Beverages",
            desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
            img: img4,
        },
        {
            id: 5,
            title: "Hot Beverages",
            desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
            img: imgHero,
        },
        {
            id: 6,
            title: "Hot Beverages",
            desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
            img: img5,
        },
    ];
  return (
    <div className="bg-[#252525]">
      <div className="container mx-auto py-10 text-white flex flex-col justify-center">
        <div className="flex flex-col items-center gap-3 mb-10">
          <h1 className="font-bold text-3xl">Our Menu</h1>
          <div className="bg-orange-400 w-[100px] h-[2px]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {Data.map((product)=>(
                <div key={product.id} className="bg-[#1e1e1e] p-5 rounded-lg shadow-md hover:shadow-lg transition duration-300">
                    <img className="w-52 mb-4 rounded-md " src={product.img} alt={product.title} />
                    <h1 className="font-semibold text-xl mb-2">{product.title}</h1>
                    <p className="text-sm text-gray-400">{product.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
