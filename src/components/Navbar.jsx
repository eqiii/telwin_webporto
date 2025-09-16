// import { useState, useEffect } from "react";

const navbar = () => {
  // const [active, setActive] = useState(false);

  // useEffect(() => {
  //   const handleScroll = () =>  {
  //     if (window.scrollY > 150) {
  //       setActive(true);
  //     } else {
  //       setActive(false);
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll)
  //   };
  // }, []);

  return (
  <div className="navbar w-full py-7 flex items-center justify-between bg-gray-800 fixed top-0 left-0 z-50">
    <div className="logo pl-6">
      <h1 className="text-3xl font-bold bg-white text-black p-1 md:bg-transparent md:text-white">
        Portofolio
      </h1>
    </div>
    <ul className="menu flex items-center gap-10 pr-6">
      <li><a href="#" className="text-lg font-medium">Beranda</a></li>
      <li><a href="#" className="text-lg font-medium">Tentang</a></li>
      <li><a href="#" className="text-lg font-medium">Proyek</a></li>
      <li><a href="#" className="text-lg font-medium">Kontak</a></li>
    </ul>
  </div>
);

}

export default navbar