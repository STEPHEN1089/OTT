// ===================== MASTER MOVIES LIST =====================
const movies = [
  {
    id: 1,
    title: "Deadpool & Wolverine",
    genre: ["Action", "Comedy", "Superhero"],
    year: 2024,
    rating: 7.8,
    duration: "128 min",
    plot: "Deadpool teams up with a reluctant alternate-universe Wolverine to rescue his collapsing timeline from annihilation by the TVA.",
    image: "https://i.pinimg.com/1200x/d0/13/93/d013932d3b16e51b7ba811f6cfc2b11e.jpg"
  },
  {
    id: 2,
    title: "Superman",
    genre: ["Action", "Superhero"],
    year: 2025,
    rating: 7.2,
    duration: "129 min",
    plot: "Clark Kent balances his Kryptonian heritage with his Earthly upbringing while confronting Lex Luthor’s schemes and a powerful new adversary.",
    image: "https://i.pinimg.com/736x/93/87/3b/93873b738d542557c650070731162ff5.jpg"
  },
  {
    id: 3,
    title: "PK",
    genre: ["Comedy", "Drama", "Sci-Fi"],
    year: 2014,
    rating: 8.1,
    duration: "153 min",
    plot: "An innocent alien stranded on Earth embarks on a journey of discovery—questioning faith, exposing hypocrisy, and forging meaningful human connections.",
    image: "https://i.pinimg.com/736x/31/9f/e8/319fe8ff0e31e1101702f78e1fbffb77.jpg"
  },
  {
    id: 4,
    title: "Tourist Family",
    genre: ["Drama", "Family", "Comedy"],
    year: 2025,
    rating: 8.2,
    duration: "150 min",
    plot: "A Sri Lankan Tamil family fleeing post-COVID economic collapse migrates to India, struggling to assimilate and survive—but through kindness, they transform a wary neighborhood into a community.",
    image: "https://i.pinimg.com/736x/d1/3e/00/d13e00b23f9651ea8cc2ebeaf5ebd2ac.jpg"
  },
  {
    id: 5,
    title: "Thudarum",
    genre: ["Thriller", "Crime", "Drama"],
    year: 2022,
    rating: 7.6,
    duration: "166 min",
    plot: "A gentle taxi driver in Ranni—deeply attached to his vintage Ambassador—is thrust into a harrowing quest for truth when corruption and a personal tragedy entwine his beloved car with an honor-killing conspiracy.",
    image: "https://assets.voxcinemas.com/posters/P_HO00012111_1744359493420.jpg"
  },
  {
    id: 6,
    title: "Lokah Chapter 1: Chandra",
    genre: ["Sci-Fi", "Thriller"],
    year: 2025,
    rating: 8.2,
    duration: "150 min",
    plot: "A mysterious woman in Bengaluru reveals herself as Neeli, a supernatural yakshi, using her ancient powers to dismantle an organ-trafficking ring while evading a corrupt cop.",
    image: "https://images.filmibeat.com/webp/ph-big/2025/08/lokah-chapter-one-chandra1754914080_1.jpg"
  },
  {
    id: 7,
    title: "Vikram",
    genre: ["Action", "Thriller"],
    year: 2022,
    rating: 8.4,
    duration: "175 min",
    plot: "A retired black-ops commander leads a masked vigilante squad against a ruthless drug cartel, igniting a dark underworld war where justice—not vengeance—is the mission.",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/ca7956174710935.64a6e42bcdb81.jpg"
  },
  {
    id: 8,
    title: "Taree Zameen Par",
    genre: ["Drama"],
    year: 2007,
    rating: 8.3,
    duration: "164 min",
    plot: "A young boy, Ishaan, struggles with school because of undiagnosed dyslexia. Misunderstood by his parents and teachers, he feels unwanted and lost. When a compassionate art teacher discovers his hidden talent and condition, Ishaan begins to regain confidence, proving that every child is special in their own way.",
    image: "https://wallpapercave.com/wp/wp7874617.jpg"
  },
  {
    id: 9,
    title: "John Wick: Chapter 4",
    genre: ["Action", "Thriller", "Crime"],
    year: 2023,
    rating: 8.2,
    duration: "169 min",
    plot: "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
    image: "https://i.pinimg.com/1200x/16/be/8c/16be8c267ab979f5e70e4a364184f28a.jpg"
},
{
  id: 10,
  title: "F1",
  genre: ["Action", "Drama", "Sports"],
  year: 2025,
  rating: 7.8,
  duration: "155 min",
  plot: "Sonny Hayes, a legendary former Formula 1 driver, returns after a 30-year absence to help save a struggling F1 team and mentor a hotshot young driver, all while confronting unresolved parts of his past.",
  image: "https://i.pinimg.com/1200x/f3/88/b4/f388b4c72f78ced7e7b155b954901a06.jpg"
},
{
  id: 11,
  title: "Petta",
  genre: ["Action", "Drama"],
  year: 2019,
  rating: 7.1,
  duration: "170 min",
  plot: "Kaali, a mysterious man who takes up work as a hostel warden at a college, becomes entangled with gangsters and his old enemies when his violent past resurfaces, forcing him to defend himself and the students.",
  image: "https://i.pinimg.com/1200x/ca/ea/8b/caea8bc71703b12373b47c5a081be70b.jpg"
},
{
  id: 12,
  title: "Kishkindha Kaandam",
  genre: ["Mystery", "Thriller", "Drama"],
  year: 2024,
  rating: 8.0,
  duration: "125 min",
  plot: "Appu Pillai, a retired army officer living with his son Ajay, deals with strange happenings when his grandson Chachu goes missing and his licensed pistol is lost. As Ajay’s wife Aparna tries to uncover the truth, she discovers that Appu Pillai may be suffering from memory loss and hiding dark secrets, all set against the backdrop of a forest inhabited by monkeys.",
  image: "https://i.pinimg.com/736x/79/4a/87/794a87eeb8ee9713d81a9f2fac1eb4b4.jpg"
}
];
