

const projectsLagi = [
  {
    title: "Kalkulator Zakat Emas",
    description:
      "Kalkulator ini membantu kamu menentukan apakah harta emas sudah mencapai nisab...",
    image: "img/image copy 7.png",
    link: "https://github.com/nurrasyid1124/project-zakat-emas.git",
  },
  {
    title: "Lampu Merah",
    description: "Website ini membantu pengguna memahami fungsi setiap warna lampu lalu lintas..",
    image: "img/image copy 7.png",
    link: "https://github.com/nurrasyid1124/lampu.traffic.js.git",
  },
  {
    title: "Calculator",
    description: "Kalkulator online untuk penjumlahan, pengurangan, dan untuk menghitung yg lainnya",
    image: "img/image copy 8.png",
    link: "https://github.com/nurrasyid1124/Calculator-js.git",
  },
  {
    title: "Portofolio",
    description: "Sebuah web portfolio yg tempat kita sebelum mempresentasikan sbuah pelajaran atau yg lainnya",
    image: "img/image copy 8.png",
    link: "https://www.canva.com/design/DAG5qqzRxmU/NJ9ZFCDJcUr1X6mJgRRBGA/edit?utm_content=DAG5qqzRxmU&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
  },
  {
    title: "Youtube",
    description: "Aplikasi buat Menonton film atau meng uplod vidio yg ingin kita buat",
    image: "img/image copy 8.png",
    link: "https://www.youtube.com/@NurRasyid-m3c",
  },
];

const gallery = document.getElementById("gallery");

for (let i = 0; i < projectsLagi.length; i++) {
  let project = projectsLagi[i];

  let card = document.createElement("div");
  card.className = "project-card";

  let title = document.createElement("h2");
  title.textContent = project.title;

  let description = document.createElement("p");
  description.textContent = project.description;

  let img = document.createElement("img")
  img.src = project.image

  let a = document.createElement("a")
  a.href = project.link
  a.textContent =" lihat selengkapnya"
  a.className = "detail-btn"

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(a);

  gallery.appendChild(card);
}