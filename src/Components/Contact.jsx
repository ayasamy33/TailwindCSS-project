
const Contact = () => {
  return (
    <div className="container mx-auto grid lg:grid-cols-[2fr,1fr] gap-10 mt-14 mb-[95px]">
        <div className="flex flex-col bg-[#1e1e1e] py-10 px-10 gap-3 text-white">
          <h1 className="text-orange-300 font-bold text-3xl">Need Help? Open a Ticket</h1>
          <p className="mt-1">Our support team will get back to you ASAP via email.</p>
          <div className="grid grid-cols-2 gap-10 ">
            <div className="flex flex-col gap-2">
              <label className="font-medium text-sm">Your Name</label>
              <input className="bg-[#3f181c] rounded-md text-sm p-3 outline-none focus:ring-2 focus:ring-orange-400 transition duration-200" placeholder="Enter Your Name" type="text" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-medium text-sm">Your Email</label>
              <input className="bg-[#3f181c] rounded-md text-sm p-3 outline-none focus:ring-2 focus:ring-orange-400 transition duration-200" placeholder="Enter Your Email" type="text" />
            </div>
          </div>

          <textarea cols={10} rows={5} className="bg-[#3f181c] rounded-md p-4 mt-7 outline-none focus:ring-2 focus:ring-orange-400 transition duration-200" placeholder="Write your message here...">Write your message here...</textarea>

          <button className="bg-[#f97316] rounded-full py-3 mt-2 font-semibold w-[150px] hover:bg-[#bb5309] focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-300">Submit Ticket</button>
        </div>

        <div className="flex flex-col bg-[#1e1e1e] px-6 py-7 gap-4 text-white">
          <h1 className="text-orange-300 font-bold text-2xl">Subscribe to receive future updates</h1>
          <p>Lorem ipsum dolor sited Sed ullam corper consectur adipiscing Mae ornare massa quis lectus.</p>
          <div className="h-[1px] bg-gray-700 w-full"></div>
          <div className="flex flex-col gap-5 mt-5">
            <input className="bg-[#3f181c] rounded-md text-sm p-3 outline-none focus:ring-2 focus:ring-orange-400 transition duration-200" placeholder="Enter Your Name" type="text" />
          <input className="bg-[#3f181c] rounded-md text-sm p-3 outline-none focus:ring-2 focus:ring-orange-400 transition duration-200" placeholder="Enter Your Email" type="text" />
          </div>
          <button className="bg-[#f97316] rounded-md py-2 text-sm mt-1 hover:bg-[#bb5309] transition duration-300">Submit </button>
        </div>
    </div>
  )
}

export default Contact