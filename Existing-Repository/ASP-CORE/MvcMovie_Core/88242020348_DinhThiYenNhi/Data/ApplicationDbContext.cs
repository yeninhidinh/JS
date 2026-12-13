using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using _88242020348_DinhThiYenNhi.Models;

namespace _88242020348_DinhThiYenNhi.Data;

public class ApplicationDbContext : IdentityDbContext
{
    public DbSet<Movie> Movies { get; set; }
    public DbSet<Genre> Genres { get; set; }
    public DbSet<ChiTietHoaDon> ChiTietHoaDons { get; set; }
    public DbSet<HoaDon> HoaDons { get; set; }
    public DbSet<ShippingDetail> ShippingDetails { get; set; }

    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }
}

public static class SeedData
{
    public static void Initialize(IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

        context.Database.EnsureCreated();

        if (!context.Genres.Any(g => g.Name == "Kinh Dị"))
        {
            context.Genres.Add(new Genre { Name = "Kinh Dị" });
        }
        if (!context.Genres.Any(g => g.Name == "Hoạt Hình"))
        {
            context.Genres.Add(new Genre { Name = "Hoạt Hình" });
        }
        if (!context.Genres.Any(g => g.Name == "Tâm Lý"))
        {
            context.Genres.Add(new Genre { Name = "Tâm Lý" });
        }
        if (!context.Genres.Any(g => g.Name == "Hành Động"))
        {
            context.Genres.Add(new Genre { Name = "Hành Động" });
        }
        context.SaveChanges();

        var kinhDiId = context.Genres.First(g => g.Name == "Kinh Dị").ID;
        var hoatHinhId = context.Genres.First(g => g.Name == "Hoạt Hình").ID;
        var tamLyId = context.Genres.First(g => g.Name == "Tâm Lý").ID;
        var hanhDongId = context.Genres.First(g => g.Name == "Hành Động").ID;

        var seedMovies = new List<Movie>
        {
            new Movie
            {
                Title = "Con Mắt Thứ Ba",
                ReleaseDate = new DateTime(2026, 12, 13),
                GenreID = kinhDiId,
                Price = 85000,
                Rated = 4,
                Summary = "Một hiện tượng siêu nhiên đáng sợ đang đe dọa nhiều số phận.",
                PicturePath = "/images/con mắt thứ ba.jpg"
            },
            new Movie
            {
                Title = "Mẹ Mìn",
                ReleaseDate = new DateTime(2026, 12, 12),
                GenreID = kinhDiId,
                Price = 80000,
                Rated = 4,
                Summary = "Nỗi ám ảnh gia đình và bí mật đen tối được hé lộ.",
                PicturePath = "/images/mẹ mìn.jpg"
            },
            new Movie
            {
                Title = "Zootopia 2: Phi Vụ Động Trời",
                ReleaseDate = new DateTime(2026, 12, 10),
                GenreID = hoatHinhId,
                Price = 90000,
                Rated = 5,
                Summary = "Judy và Nick tiếp tục một cuộc điều tra đầy hồi hộp.",
                PicturePath = "/images/zootopia2.jpg"
            },
            new Movie
            {
                Title = "Thanh Gươm Diệt Quỷ",
                ReleaseDate = new DateTime(2026, 12, 26),
                GenreID = hoatHinhId,
                Price = 80000,
                Rated = 5,
                Summary = "Tanjiro và những người bạn bước vào cuộc chiến kịch tính.",
                PicturePath = "/images/thanh gươm diệt quỷ.jpg"
            },
            new Movie
            {
                Title = "Vùng Đất Linh Hồn",
                ReleaseDate = new DateTime(2026, 12, 14),
                GenreID = hoatHinhId,
                Price = 85000,
                Rated = 5,
                Summary = "Chihiro lạc vào thế giới linh hồn và tìm cách cứu gia đình.",
                PicturePath = "/images/vùng đất linh hồn.jpg"
            },
            new Movie
            {
                Title = "North - Bà Chúa Tuyết",
                ReleaseDate = new DateTime(2026, 12, 15),
                GenreID = hoatHinhId,
                Price = 80000,
                Rated = 4,
                Summary = "Một chuyến phiêu lưu kỳ diệu giữa vương quốc băng tuyết.",
                PicturePath = "/images/North - Bà Chúa Tuyết.jpg"
            },
            new Movie
            {
                Title = "Ngày Con Còn Mẹ",
                ReleaseDate = new DateTime(2026, 12, 16),
                GenreID = tamLyId,
                Price = 80000,
                Rated = 4,
                Summary = "Câu chuyện cảm động về tình thân và những điều chưa kịp nói.",
                PicturePath = "/images/ngày con còn mẹ.jpg"
            },
            new Movie
            {
                Title = "Godzilla x Kong: Đế Chế Mới",
                ReleaseDate = new DateTime(2026, 12, 17),
                GenreID = hanhDongId,
                Price = 95000,
                Rated = 5,
                Summary = "Godzilla và Kong hợp sức trước mối đe dọa mới.",
                PicturePath = "/images/Godzilla Trừ Không.jpg"
            }
        };

        foreach (var movie in seedMovies)
        {
            var existingMovie = context.Movies.FirstOrDefault(m => m.Title == movie.Title);
            if (existingMovie == null)
            {
                context.Movies.Add(movie);
            }
            else
            {
                existingMovie.PicturePath = movie.PicturePath;
                existingMovie.Summary = movie.Summary;
                existingMovie.Rated = movie.Rated;
                existingMovie.Price = movie.Price;
                existingMovie.ReleaseDate = movie.ReleaseDate;
                existingMovie.GenreID = movie.GenreID;
            }
        }

        context.SaveChanges();
    }
}