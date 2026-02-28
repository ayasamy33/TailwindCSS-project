import { imgHero } from "../assets"

const Hero = () => {
  return (
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center my-20 gap-10">

        <div className="flex flex-col text-white gap-6 max-w-lg">
            <h2 className="text-orange-300 font-bold font-mono text-4xl">Best Coffee</h2>
            <h1 className="font-bold text-4xl ">Make Your Day Great With Our Special Coffee</h1>
            <p className="text-lg">Welcome to our coffee paradise, where every bean tells a story and every cup sparks joy.</p>
            <div className="flex gap-4">
                <button className="bg-orange-500 font-medium px-6 py-3 rounded-full hover:bg-transparent transition duration-300">Order Now</button>
                <button className="bg-transparent font-medium border border-white px-6 py-3  rounded-full">Contact Us</button>
            </div>
        </div>

        <div className="flex justify-center">
            <img src={imgHero} alt="imgHero" />
        </div>

        
    </div>
  )
}

export default Hero