using AIReactPeopleCars.Data;
using AIReactPeopleCars.Web.Models;
using Microsoft.AspNetCore.Mvc;

namespace AIReactPeopleCars.Web.Controllers;

[ApiController]
[Route("api/people")]
public class PeopleController(PeopleRepository repository) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Search([FromQuery] string search = "")
        => Ok(await repository.SearchAsync(search));

    [HttpPost]
    public async Task<IActionResult> Add([FromBody] PersonRequest request)
    {
        var person = await repository.AddAsync(request.FirstName, request.LastName, request.Age.Value);
        return CreatedAtAction(nameof(GetCars), new { id = person.Id }, person);
    }

    [HttpGet("{id:int}/cars")]
    public async Task<IActionResult> GetCars(int id, [FromQuery] string search = "")
    {
        var result = await repository.GetCarsAsync(id, search);
        return result == null ? NotFound() : Ok(result);
    }

    [HttpDelete("{id:int}/cars")]
    public async Task<IActionResult> DeleteCars(int id)
        => await repository.DeleteCarsAsync(id) ? NoContent() : NotFound();
}
