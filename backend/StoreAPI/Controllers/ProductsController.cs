using Microsoft.AspNetCore.Mvc;
using StoreAPI.Models;

namespace StoreAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private static readonly List<Product> Products = new()
    {
        new Product
        {
            Id = 1,
            Name = "Wireless Headphones",
            Description = "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
            Price = 149.99m,
            Category = "Electronics",
            ImageUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
            Stock = 25,
            Rating = 4.5,
            ReviewCount = 128
        },
        new Product
        {
            Id = 2,
            Name = "Smart Watch",
            Description = "Feature-packed smartwatch with fitness tracking, heart rate monitor, and GPS.",
            Price = 299.99m,
            Category = "Electronics",
            ImageUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
            Stock = 15,
            Rating = 4.7,
            ReviewCount = 256
        },
        new Product
        {
            Id = 3,
            Name = "Running Shoes",
            Description = "Comfortable and durable running shoes with advanced cushioning technology.",
            Price = 89.99m,
            Category = "Sports",
            ImageUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
            Stock = 40,
            Rating = 4.3,
            ReviewCount = 89
        },
        new Product
        {
            Id = 4,
            Name = "Coffee Maker",
            Description = "Programmable coffee maker with 12-cup capacity and auto-brew feature.",
            Price = 79.99m,
            Category = "Home",
            ImageUrl = "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
            Stock = 30,
            Rating = 4.6,
            ReviewCount = 167
        },
        new Product
        {
            Id = 5,
            Name = "Yoga Mat",
            Description = "Premium non-slip yoga mat with extra cushioning for comfort.",
            Price = 34.99m,
            Category = "Sports",
            ImageUrl = "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400",
            Stock = 50,
            Rating = 4.4,
            ReviewCount = 92
        },
        new Product
        {
            Id = 6,
            Name = "Laptop Stand",
            Description = "Adjustable aluminum laptop stand for improved ergonomics and airflow.",
            Price = 44.99m,
            Category = "Electronics",
            ImageUrl = "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
            Stock = 35,
            Rating = 4.8,
            ReviewCount = 203
        },
        new Product
        {
            Id = 7,
            Name = "Water Bottle",
            Description = "Insulated stainless steel water bottle keeps drinks cold for 24 hours.",
            Price = 24.99m,
            Category = "Sports",
            ImageUrl = "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
            Stock = 60,
            Rating = 4.5,
            ReviewCount = 145
        },
        new Product
        {
            Id = 8,
            Name = "Desk Lamp",
            Description = "LED desk lamp with adjustable brightness and color temperature.",
            Price = 39.99m,
            Category = "Home",
            ImageUrl = "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
            Stock = 28,
            Rating = 4.6,
            ReviewCount = 76
        },
        new Product
        {
            Id = 9,
            Name = "Bluetooth Speaker",
            Description = "Portable Bluetooth speaker with 360-degree sound and waterproof design.",
            Price = 69.99m,
            Category = "Electronics",
            ImageUrl = "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
            Stock = 22,
            Rating = 4.4,
            ReviewCount = 134
        },
        new Product
        {
            Id = 10,
            Name = "Backpack",
            Description = "Durable travel backpack with laptop compartment and USB charging port.",
            Price = 54.99m,
            Category = "Accessories",
            ImageUrl = "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
            Stock = 18,
            Rating = 4.7,
            ReviewCount = 198
        }
    };

    [HttpGet]
    public ActionResult<IEnumerable<Product>> GetProducts(
        [FromQuery] string? category = null,
        [FromQuery] string? search = null,
        [FromQuery] decimal? minPrice = null,
        [FromQuery] decimal? maxPrice = null)
    {
        var products = Products.AsEnumerable();

        if (!string.IsNullOrEmpty(category))
        {
            products = products.Where(p => p.Category.Equals(category, StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrEmpty(search))
        {
            products = products.Where(p =>
                p.Name.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                p.Description.Contains(search, StringComparison.OrdinalIgnoreCase));
        }

        if (minPrice.HasValue)
        {
            products = products.Where(p => p.Price >= minPrice.Value);
        }

        if (maxPrice.HasValue)
        {
            products = products.Where(p => p.Price <= maxPrice.Value);
        }

        // Simulate network delay
        Thread.Sleep(500);

        return Ok(products);
    }

    [HttpGet("{id}")]
    public ActionResult<Product> GetProduct(int id)
    {
        var product = Products.FirstOrDefault(p => p.Id == id);

        if (product == null)
        {
            return NotFound();
        }

        // Simulate network delay
        Thread.Sleep(300);

        return Ok(product);
    }
}
