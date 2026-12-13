using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace _88242020348_DinhThiYenNhi.Models;

public class ChiTietHoaDon
{
    [Key]
    public int MaChiTietHoaDon { get; set; }

    [ForeignKey("HoaDonObj")]
    public int MaHoaDon { get; set; }
    public virtual HoaDon HoaDonObj { get; set; } = null!;

    [ForeignKey("MovieObj")]
    public int MaMovie { get; set; }
    public virtual Movie MovieObj { get; set; } = null!;

    public int SoLuong { get; set; }
}