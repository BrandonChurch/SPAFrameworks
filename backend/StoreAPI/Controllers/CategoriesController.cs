using Microsoft.AspNetCore.Mvc;
using StoreAPI.Models;

namespace StoreAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private static readonly List<Category> Categories = new()
    {
        new Category { Id = 1, Name = "Electronics", Description = "Electronic devices and accessories" },
        new Category { Id = 2, Name = "Sports", Description = "Sports and fitness equipment" },
        new Category { Id = 3, Name = "Home", Description = "Home and kitchen products" },
        new Category { Id = 4, Name = "Accessories", Description = "Various accessories and gear" }
    };

    [HttpGet]
    public ActionResult<IEnumerable<Category>> GetCategories()
    {
        Thread.Sleep(300);
        return Ok(Categories);
    }
}
