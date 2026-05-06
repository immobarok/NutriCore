// components/Cards.jsx
import Image from "next/image";
import Link from "next/link";

const getCards = async () => {
  // simulate delay (like API)
  await new Promise((res) => setTimeout(res, 2000));

  return [
    {
      title: "Web Development",
      desc: "Build modern, fast, and scalable web applications.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      href: "/learn",
    },
    {
      title: "UI/UX Design",
      desc: "Design clean and user-friendly interfaces.",
      img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
      href: "/learn",
    },
    {
      title: "Mobile Apps",
      desc: "Create cross-platform mobile applications.",
      img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c",
      href: "/learn",
    },
    {
      title: "AI Solutions",
      desc: "Integrate AI to automate and enhance systems.",
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
      href: "/learn",
    },
  ];
};

const Cards = async () => {
  const cards = await getCards();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl w-full">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group"
        >
          <div className="relative w-full h-48 overflow-hidden">
            <Image
              src={`${card.img}?auto=format&fit=crop&w=800&q=80`}
              alt={card.title}
              fill
              className="object-cover group-hover:scale-105 transition duration-300"
            />
          </div>

          <div className="p-5">
            <h2 className="text-lg font-semibold text-gray-800">
              {card.title}
            </h2>
            <p className="text-gray-500 text-sm mt-2">{card.desc}</p>

            <Link
              href={card.href}
              className="mt-4 block w-full select-none bg-linear-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg text-sm font-medium hover:opacity-90 transition text-center"
            >
              Learn More
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
