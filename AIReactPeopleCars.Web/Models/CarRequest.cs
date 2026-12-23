using System.ComponentModel.DataAnnotations;

namespace AIReactPeopleCars.Web.Models;

public class CarRequest
{
    [Required, StringLength(80)]
    public string Make { get; set; } = string.Empty;
    [Required, StringLength(80)]
    public string Model { get; set; } = string.Empty;
    [Range(1886, 2100)]
    public int Year { get; set; }
}
