function App() {
  const projects = [
    {
      title: "Portofolio Website",
      desc: "Web portofolio sederhana",
      image: "/pr1.png",
      tags: ["HTML", "React", "Tailwind", "GPT"],
    },
    {
      title: "Poster Film",
      desc: "Tugas membuat remake poster film",
      image: "/agodzilla.png",
      tags: ["Photoshop"],
    },
    {
      title: "Product Design",
      desc: "Desain topi unisex",
      image: "/lmt lumba.png",
      tags: ["Photoshop"],
    },
    {
      title: "Poster",
      desc: "remake poster makanan",
      image: "/basuk depan.png",
      tags: ["Photoshop","Illustrator"],
    },
    {
      title: "Web Company",
      desc: "Ui/Ux web company",
      image: "/web.png",
      tags: ["Figma"],
    },
    {
      title: "Design Product",
      desc: "Desain produk ",
      image: "/Artboard 1.png",
      tags: ["NextJS", "TailwindCSS", "FramerMotion"],
    },
  ];

  const tools = [
  { name: "Visual Studio Code", category: "Code Editor", logo: "https://code.visualstudio.com/assets/favicon.ico" },
  { name: "React JS", category: "Framework", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
  { name: "Adobe Photoshop", category: "Design App", logo: "https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg" },
  { name: "Tailwind CSS", category: "Framework", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" },
  { name: "Bootstrap", category: "Framework", logo: "https://getbootstrap.com/docs/5.3/assets/brand/bootstrap-logo-shadow.png" },
  { name: "Javascript", category: "Language", logo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
  { name: "Node JS", category: "Javascript Runtime", logo: "https://nodejs.org/static/images/logo.svg" },
  { name: "Github", category: "Repository", logo: "https://github.githubassets.com/favicons/favicon.svg" },
  { name: "Adobe Illustrator", category: "Design App", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg" },
  { name: "Canva", category: "Design App", logo: "https://uxwing.com/wp-content/themes/uxwing/download/brands/canva-icon.svg" },
  { name: "Figma", category: "Design App", logo: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg" },
];


  return (
    <>
      {/* Section Hero */}
      <section id="home" className="pt-32 pb-20 bg-gray-900 text-white w-full">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-10">
          {/* Text */}
          <div className="w-full lg:w-1/2 space-y-5 text-center lg:text-left">
            <h1 className="text-base font-semibold text-purple-400 md:text-xl">
              Halo Semua, Saya
              <span className="block font-bold text-4xl lg:text-5xl text-white">
               Mohammad Rizqi Ar Royyan
              </span>
            </h1>
            <h2 className="text-lg lg:text-2xl font-medium text-gray-300">
              Student | <span className="text-white">Web Developer</span>
            </h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              Belajar web programming itu mudah dan menyenangkan,{" "}
              <span className="font-bold text-white">bukan!</span>
            </p>
            <a
              href="#"
              className="inline-block text-base font-semibold text-white bg-purple-600 py-3 px-8 rounded-full hover:shadow-lg hover:bg-purple-700 transition"
            >
              Hubungi Saya
            </a>
          </div>

          {/* Foto Profil */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src="/p1.jpg"
              alt="Foto Profil"
              className="w-72 lg:w-96 rounded-full shadow-lg border-4 border-purple-500 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section Tools */}
      <section className="bg-gray-900 text-white px-6 py-20">
        <h2 className="text-3xl font-bold text-center">Tools yang dipakai</h2>
        <p className="text-gray-400 text-center max-w-xl mx-auto mt-3">
          Berikut ini beberapa tools yang biasa saya pakai untuk pembuatan Website
          ataupun Design
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10 max-w-5xl mx-auto">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-gray-800 border border-gray-700 rounded-xl p-4 hover:border-purple-500 transition"
            >
              <img src={tool.logo} alt={tool.name} className="w-10 h-10" />
              <div>
                <h3 className="font-semibold">{tool.name}</h3>
                <p className="text-gray-400 text-sm">{tool.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section Proyek */}
      <section className="bg-gray-900 text-white px-6 py-20">
        <h1 className="text-3xl font-bold text-center">Proyek</h1>
        <p className="text-center text-gray-400 mt-2">
          Berikut ini beberapa proyek yang telah saya buat.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-[1.02] transition-transform"
            >
              <img src={project.image} alt={project.title} className="w-full" />
              <div className="p-5 flex flex-col flex-grow">
                <h2 className="text-xl font-bold">{project.title}</h2>
                <p className="text-gray-400 text-sm mt-2">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-gray-700 text-xs px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="mt-auto bg-purple-600 hover:bg-purple-700 transition-colors text-white font-semibold px-4 py-2 rounded-xl w-full text-center">
                  Lihat Website
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default App;
