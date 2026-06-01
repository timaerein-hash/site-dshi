// src/app/components/NewsCard.jsx
export default function NewsCard({ image, title }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl 
                    transition duration-300 flex flex-col h-full">
      
      {/* Изображение */}
      <div className="h-56">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Контент */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-semibold text-lg leading-7 mb-6 flex-1">
          {title}
        </h3>
        
        {/* Кнопка */}
        <button className="mt-auto w-full bg-[#b58b55] hover:bg-[#9c7448] 
                         text-white py-3.5 rounded-2xl transition duration-300 font-medium">
          Подробнее
        </button>
      </div>
    </div>
  );
}