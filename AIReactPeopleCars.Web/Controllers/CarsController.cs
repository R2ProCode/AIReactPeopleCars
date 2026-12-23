using AIReactPeopleCars.Data;
using AIReactPeopleCars.Web.Models;
using Microsoft.AspNetCore.Mvc;

namespace AIReactPeopleCars.Web.Controllers;

[ApiController]
[Route("api/people/{personId:int}/cars")]
public class CarsController(PeopleRepository repository) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Add(int personId, [FromBody] CarRequest request)
    {
        var car = await repository.AddCarAsync(personId, request.Make, request.Model, request.Year);
        return car == null ? NotFound() : StatusCode(StatusCodes.Status201Created, car);
    }
}
