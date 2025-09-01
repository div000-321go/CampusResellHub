import React from "react";

function Cards({ item }) {
  const getImageSrc = () => {
    if (item.image) {
      // If image starts with http, it's an external URL, otherwise it's from our server
      if (item.image.startsWith('http')) {
        return item.image;
      } else {
        return `http://localhost:4001${item.image}`;
      }
    }
    // Default placeholder image if no image provided
    return "https://via.placeholder.com/300x200/e2e8f0/64748b?text=No+Image";
  };

  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
          <figure>
            <img 
              src={getImageSrc()} 
              alt={item.name}
              className="w-full h-48 object-cover"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/300x200/e2e8f0/64748b?text=No+Image";
              }}
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {item.name}
              <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p>{item.title}</p>
            {item.condition && (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Condition: {item.condition}
              </p>
            )}
            <div className="card-actions justify-between">
              <div className="badge badge-outline">
                {item.price === 0 ? "FREE" : `$${item.price}`}
              </div>
              <div className=" cursor-pointer px-2 py-1 rounded-full border-[2px] hover:bg-pink-500 hover:text-white duration-200">
                Contact Seller
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
