import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ProductList({ products = [], isAuthorized = false }) {
  const router = useRouter();

  const handleBuy = (productId) => {
    if (!isAuthorized) {
      router.push("/auth"); // or open modal login
      return;
    }

    // trigger payment logic here
    console.log("Proceed to buy", productId);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {products.map((product) => (
        <div
          key={product._id || product.title}
          className="border rounded-lg p-4 shadow"
        >
          <h2 className="text-xl font-semibold">{product.title}</h2>
          <p className="text-muted-foreground mb-2">{product.description}</p>
          <p className="font-bold mb-4">₹{product.price}</p>
          <Button onClick={() => handleBuy(product._id)}>
            {isAuthorized ? "Buy Now" : "Login to Buy"}
          </Button>
        </div>
      ))}
    </div>
  );
}
