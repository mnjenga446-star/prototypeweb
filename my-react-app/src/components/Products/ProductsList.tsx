import ProductCard from './ProductCard';

export default function ProductsList() {
  const products = [
    {
      title: "Limuru Fresh Milk",
      description: "Wholesome, smooth milk packed\nfresh for dairy family nourishment",
      imageSrc: "/assets/product1.png",
      imageAlt: "Shelf-Stable Milk",
      ingredients: ["Raw Milk", "Milk Fat", "Preservations"],
      reverse: true
    },
    {
      title: "Relish Yoghurt Strawberry",
      description: "Creamy, smooth yoghurt blended\nwith sweet, juicy strawberry flavor __\npure delight in every spoonful",
      imageSrc: "/assets/product2.png",
      imageAlt: "Yogurt",
      ingredients: ["Raw Milk", "Culture", "Flavour"],
      reverse: false
    },
    {
      title: "Relish Yoghurt Vanilla",
      description: "Creamy, smooth yoghurt blended\nwith sweet, juicy strawberry flavor __\npure delight in every spoonful",
      imageSrc: "/assets/product3.png",
      imageAlt: "Cheese",
      ingredients: ["Raw Milk", "Culture", "Flavour"],
      reverse: true
    }
  ];

  return (
    <section id="products" className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            title={product.title}
            description={product.description}
            imageSrc={product.imageSrc}
            imageAlt={product.imageAlt}
            ingredients={product.ingredients}
            reverse={product.reverse}
          />
        ))}
      </div>
    </section>
  );
}