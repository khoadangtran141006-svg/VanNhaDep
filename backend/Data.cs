using Microsoft.EntityFrameworkCore;

public class House
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public decimal Price { get; set; }      // ty dong
    public double Area { get; set; }        // m2
    public int Bedrooms { get; set; }
    public int Bathrooms { get; set; }
    public string District { get; set; } = "";
    public string Address { get; set; } = "";
    public string Type { get; set; } = "Nhà mặt phố";
    public string Direction { get; set; } = "";
    public string Description { get; set; } = "";
    public bool HasRedBook { get; set; }
    public bool ByOwner { get; set; }
    public bool Urgent { get; set; }
    public bool NearSchool { get; set; }
    public bool NearMarket { get; set; }
    public bool NearHospital { get; set; }
    public bool NearSupermarket { get; set; }
    public bool Central { get; set; }
    public List<string> Images { get; set; } = [];
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class News
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Content { get; set; } = "";
    public List<string> Images { get; set; } = [];
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class Db(DbContextOptions<Db> o) : DbContext(o)
{
    public DbSet<House> Houses => Set<House>();
    public DbSet<News> News => Set<News>();

    public void Seed()
    {
        if (Houses.Any()) return;
        House H(int i, string title, decimal price, double area, int bed, int bath, string street) => new()
        {
            Title = title, Price = price, Area = area, Bedrooms = bed, Bathrooms = bath,
            District = "Quận 6", Address = street + ", Quận 6, TP.HCM", Direction = "Đông Nam",
            Description = "Dữ liệu mẫu. Nhà thiết kế hiện đại, hẻm xe hơi thông thoáng, gần chợ, trường học.",
            HasRedBook = true, ByOwner = i < 3, Urgent = i == 3, NearMarket = true, NearSchool = true,
            Images = [$"/demo/{i}.jpg"], CreatedAt = DateTime.UtcNow.AddMinutes(-i)
        };
        Houses.AddRange(
            H(1, "Nhà 2 tầng, hẻm xe hơi, Quận 6", 5.8m, 60, 3, 2, "Đường Bình Phú, Phường 11"),
            H(2, "Nhà mặt tiền đường Hậu Giang", 7.5m, 100, 4, 3, "Đường Hậu Giang, Phường 6"),
            H(3, "Nhà đẹp gần chợ Bình Tây", 4.2m, 65, 2, 2, "Đường Chợ Lớn, Phường 11"));
        SaveChanges();
    }
}
