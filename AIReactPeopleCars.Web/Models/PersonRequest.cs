using System.ComponentModel.DataAnnotations;

namespace AIReactPeopleCars.Web.Models;

public class PersonRequest
{
    [Required, StringLength(120)]
    public string FirstName { get; set; } = string.Empty;
    [Required, StringLength(120)]
    public string LastName { get; set; } = string.Empty;
    [Required, Range(0, 120)]
    public int? Age { get; set; }
}
